-- Account and case requests still verify the signed-in identity. Case
-- handlers must also re-enter their password in the server handler.
create or replace function private.privacy_case_handler_allowed(p_actor uuid)
returns boolean language plpgsql stable security definer set search_path = '' as $$
begin
  if current_setting('role', true) is distinct from 'service_role' then
    raise exception 'Restricted boolean lookup' using errcode = '42501';
  end if;
  return exists (
    select 1
    from private.privacy_case_handlers h
    join public.admin_users a on a.user_id = h.user_id
    join auth.users u on u.id = h.user_id
    where h.user_id = p_actor and h.enabled and u.email_confirmed_at is not null
  );
end;
$$;

-- Invoice RPCs remain admin-only and require the current Auth session.
create or replace function private.hire_test_invoice_admin()
returns boolean language sql stable set search_path = '' as $$
  select coalesce(public.is_admin_account(), false) and exists (
    select 1
    from auth.sessions s
    join auth.users u on u.id = s.user_id
    where s.user_id = auth.uid()
      and s.id::text = auth.jwt()->>'session_id'
      and (s.not_after is null or s.not_after > statement_timestamp())
      and u.email_confirmed_at is not null
  );
$$;
