-- Account registration reads only the caller's progress. The existing
-- acceptance RPCs still validate the version and store immutable receipts.
create function public.get_my_registration_step()
returns text
language plpgsql stable security definer
set search_path = ''
as $$
declare
  actor uuid := auth.uid();
begin
  if actor is null then raise insufficient_privilege; end if;

  if public.is_youth_account(actor) then
    if exists (
      select 1 from (select private.current_youth_terms() as version) terms
      where terms.version is not null and not exists (
        select 1 from private.youth_terms_acceptances a
        where a.youth_user_id=actor and a.version=terms.version
      )
    ) then return 'terms'; end if;
  elsif public.is_company_account(actor) then
    if not exists (
      select 1 from public.company_profiles c
      where c.user_id=actor
        and nullif(btrim(c.company_name),'') is not null
        and nullif(btrim(c.industry),'') is not null
        and nullif(btrim(c.administrator),'') is not null
        and (nullif(btrim(c.organization_number),'') is not null
          or (c.verification_status='verified' and private.current_company_agreement() is null))
    ) then return 'profile'; end if;

    if not private.company_has_current_agreement(actor) then return 'agreement'; end if;
    if not private.can_use_recruitment_agreement(actor) then return 'notice'; end if;
  end if;
  return 'complete';
end;
$$;
revoke all on function public.get_my_registration_step() from public, anon, authenticated;
grant execute on function public.get_my_registration_step() to authenticated;

-- Use the same agreement and applicant-notice predicates that already protect
-- open job writes. The trigger evaluates intent before the RLS WITH CHECK.
create or replace function public.set_job_publication_status()
returns trigger
language plpgsql security definer
set search_path = ''
as $$
begin
  if new.job_kind='employment' and public.is_company_account(new.company_user_id) then
    if tg_op='INSERT' and new.company_user_id=auth.uid() then
      -- Synchronize an employer's insert with review and the notice/receipt
      -- triggers, so neither side misses a concurrently saved listing.
      perform 1 from public.company_profiles c where c.user_id=new.company_user_id for no key update;
    end if;
    new.publication_status := case
      when public.is_verified_company(new.company_user_id)
        and private.can_use_recruitment_agreement(new.company_user_id) then 'published'
      else 'pending_verification'
    end;
  elsif tg_op='INSERT' then
    new.publication_status := case when public.is_verified_company(new.company_user_id) then 'published'
      else 'pending_verification' end;
  elsif new.publication_status is distinct from old.publication_status
    and not public.is_admin_account() then
    new.publication_status := old.publication_status;
  end if;
  return new;
end;
$$;
revoke all on function public.set_job_publication_status() from public, anon, authenticated;

-- A company may be reviewed before its first notice is saved or may accept
-- a new agreement after it was verified. Reconcile only its own waiting ads.
create function private.publish_company_jobs_after_registration()
returns trigger
language plpgsql security definer
set search_path = ''
as $$
begin
  perform 1 from public.company_profiles c where c.user_id=new.company_user_id for no key update;
  if public.is_verified_company(new.company_user_id)
    and private.can_use_recruitment_agreement(new.company_user_id) then
    update public.jobs
    set publication_status='published'
    where company_user_id=new.company_user_id and job_kind='employment'
      and publication_status='pending_verification';
  end if;
  return new;
end;
$$;
revoke all on function private.publish_company_jobs_after_registration() from public, anon, authenticated;
create trigger publish_waiting_company_jobs_after_notice after insert
on private.company_recruitment_notices
for each row execute function private.publish_company_jobs_after_registration();
create trigger publish_waiting_company_jobs_after_agreement after insert
on private.company_agreement_acceptances
for each row execute function private.publish_company_jobs_after_registration();

create or replace function public.review_company_verification(p_company_user_id uuid, p_decision text, p_reason text default null)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_admin_account() then raise exception 'Admin access required' using errcode = '42501'; end if;
  if p_decision not in ('verified', 'rejected') then raise exception 'Invalid verification decision' using errcode = '22023'; end if;
  if p_decision = 'rejected' and coalesce(btrim(p_reason), '') = '' then raise exception 'A rejection reason is required' using errcode = '22023'; end if;
  if p_decision = 'verified' and not exists (
    select 1 from public.company_profiles where user_id = p_company_user_id and organization_number is not null
  ) then raise exception 'Organization number is required' using errcode = '22023'; end if;

  update public.company_profiles
  set verification_status = p_decision,
      verified_at = case when p_decision = 'verified' then now() else null end,
      verified_by_user_id = case when p_decision = 'verified' then auth.uid() else null end,
      verification_rejection_reason = case when p_decision = 'rejected' then btrim(p_reason) else null end
  where user_id = p_company_user_id;
  if not found then raise exception 'Company not found' using errcode = 'P0002'; end if;

  update public.jobs
  set publication_status = case when p_decision = 'verified' then 'published' else 'pending_verification' end
  where company_user_id = p_company_user_id;

  insert into public.notifications(user_id, type, title, body, href)
  values (
    p_company_user_id,
    'company_verification',
    case when p_decision = 'verified' then 'Företaget är verifierat' else 'Verifieringen behöver kompletteras' end,
    case when p_decision = 'verified'
      then case when private.can_use_recruitment_agreement(p_company_user_id)
        then 'Era aktiva annonser är nu synliga för arbetssökande.'
        else 'Företaget är verifierat. Slutför företagsregistreringen för att publicera era aktiva annonser.'
      end
      else btrim(p_reason)
    end,
    '/company'
  );
end;
$$;

-- Repair eligible records from before the registration flow was connected.
update public.jobs
set publication_status='published'
where job_kind='employment' and publication_status='pending_verification'
  and public.is_verified_company(company_user_id)
  and private.can_use_recruitment_agreement(company_user_id);

create or replace function public.list_public_job_previews()
returns table(id uuid, title text, city text)
language sql stable security definer
set search_path = ''
as $$
  select j.id, j.title::text, j.city::text
  from public.jobs j
  where j.job_kind = 'employment'
    and j.is_active
    and j.status = 'active'
    and j.publication_status = 'published'
    and public.is_verified_company(j.company_user_id)
    and private.can_use_recruitment_agreement(j.company_user_id)
  order by j.created_at desc, j.id desc
  limit 6;
$$;

notify pgrst, 'reload schema';
