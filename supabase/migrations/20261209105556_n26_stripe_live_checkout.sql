alter table private.hire_bank_invoices
  add column stripe_attempt_id uuid unique,
  add column stripe_reserved_at timestamptz,
  add column stripe_session_id text unique check (stripe_session_id ~ '^cs_live_[A-Za-z0-9]+$'),
  add constraint hire_bank_stripe_reservation_consistent check (
    (stripe_attempt_id is null) = (stripe_reserved_at is null)
    and (stripe_session_id is null or stripe_attempt_id is not null)
  );

create function private.guard_hire_bank_stripe_settlement()
returns trigger language plpgsql set search_path = '' as $$
begin
  if old.paid_at is null and new.paid_at is not null and old.stripe_attempt_id is not null
    and (new.stripe_session_id is null or new.payment_reference is distinct from new.stripe_session_id) then
    raise exception 'En kortbetalning har påbörjats. Kontrollera Stripe innan du stämmer av en bankgirobetalning.'
      using errcode = '22023';
  end if;
  return new;
end;
$$;
revoke all on function private.guard_hire_bank_stripe_settlement() from public, anon, authenticated, service_role;
create trigger guard_hire_bank_stripe_settlement
before update of paid_at on private.hire_bank_invoices
for each row execute function private.guard_hire_bank_stripe_settlement();

create function public.hire_bank_stripe_checkout(
  p_action text, p_invoice uuid, p_company uuid, p_attempt uuid, p_session text, p_amount integer
)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare invoice private.hire_bank_invoices%rowtype;
begin
  -- Stripe and the existing manual bankgiro RPC share this invoice lock.
  select * into invoice from private.hire_bank_invoices where id = p_invoice for update;
  if not found or invoice.invoice_number is null then return null; end if;

  if p_action = 'reserve' then
    if p_company is null or invoice.company_user_id is distinct from p_company
      or public.is_verified_company(p_company) is not true then
      return null;
    end if;
    if invoice.paid_at is not null then return jsonb_build_object('paid', true); end if;
    if invoice.held_at is not null then return null; end if;
    if invoice.stripe_attempt_id is null then
      update private.hire_bank_invoices
        set stripe_attempt_id = gen_random_uuid(), stripe_reserved_at = now()
        where id = p_invoice returning * into invoice;
    end if;
    return jsonb_build_object('attempt', invoice.stripe_attempt_id, 'reservedAt', invoice.stripe_reserved_at,
      'session', invoice.stripe_session_id, 'amount', invoice.amount_ore);
  end if;

  if invoice.stripe_attempt_id is null or invoice.stripe_attempt_id is distinct from p_attempt
    or p_session is null or p_session !~ '^cs_live_[A-Za-z0-9]+$'
    or (invoice.stripe_session_id is not null and invoice.stripe_session_id <> p_session)
    or p_amount is distinct from invoice.amount_ore then
    return null;
  end if;
  if invoice.paid_at is not null then
    return case when invoice.payment_reference = p_session then jsonb_build_object('paid', true) else null end;
  end if;

  if p_action = 'expire' then
    update private.hire_bank_invoices set stripe_attempt_id = null, stripe_reserved_at = null, stripe_session_id = null
      where id = p_invoice;
  elsif p_action = 'attach' and invoice.held_at is null then
    update private.hire_bank_invoices set stripe_session_id = p_session where id = p_invoice;
  elsif p_action = 'settle' then
    -- Record a confirmed charge even if the underlying case was meanwhile put on hold.
    update private.hire_bank_invoices set stripe_session_id = p_session, paid_at = now(), payment_reference = p_session
      where id = p_invoice;
  else
    return null;
  end if;

  return jsonb_build_object('ok', true);
end;
$$;

revoke all on function public.hire_bank_stripe_checkout(text,uuid,uuid,uuid,text,integer)
  from public, anon, authenticated, service_role;
grant execute on function public.hire_bank_stripe_checkout(text,uuid,uuid,uuid,text,integer) to service_role;
