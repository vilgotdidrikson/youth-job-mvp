-- DevStaging only. No Stripe requests, all data is synthetic and rolled back.
begin;
do $$
declare
  company uuid := gen_random_uuid();
  other_company uuid := gen_random_uuid();
  admin uuid := gen_random_uuid();
  invoice_id uuid := gen_random_uuid();
  attempt uuid;
  state jsonb;
  session_id constant text := 'cs_live_FinancialFixture';
begin
  insert into auth.users(id,email,email_confirmed_at,raw_user_meta_data,raw_app_meta_data)
  values
    (company,'stripe-qa-'||company||'@example.invalid',now(),'{"role":"company"}','{}'),
    (other_company,'stripe-qa-'||other_company||'@example.invalid',now(),'{"role":"company"}','{}'),
    (admin,'stripe-qa-'||admin||'@example.invalid',now(),'{"role":"private"}','{}');
  insert into public.admin_users(user_id) values(admin);
  perform set_config('request.jwt.claim.sub',admin::text,true);
  update public.company_profiles set organization_number='559000-0000', verification_status='verified' where user_id=company;
  insert into private.company_agreement_acceptances(company_user_id,version,company_name,organization_number,representative,representative_role)
  select company,version,'Fiktivt bolag','5590000000','QA','QA'
  from (select private.current_company_agreement() as version) agreement where version is not null;
  if not public.is_verified_company(company) then raise exception 'Fixture company must be verified'; end if;
  insert into private.hire_bank_invoices(id,company_user_id,buyer_name,buyer_org,address_line1,postal_code,city,recipient,terms_version,terms_text,seller,amount_ore,invoice_number,issued_on,due_on)
  values(invoice_id,company,'Fiktivt bolag','5590000000','Testgatan 1','12345','Testort','invoice@example.invalid','bankgiro-qa','Fiktiva testvillkor','{}',80000,'QA-STRIPE-LIVE',current_date,current_date+30);

  if has_function_privilege('authenticated','public.hire_bank_stripe_checkout(text,uuid,uuid,uuid,text,integer)','EXECUTE') then
    raise exception 'Checkout RPC is directly callable by clients';
  end if;
  if public.hire_bank_stripe_checkout('reserve',invoice_id,other_company,null,null,null) is not null then
    raise exception 'Foreign company could reserve invoice';
  end if;
  state := public.hire_bank_stripe_checkout('reserve',invoice_id,company,null,null,null);
  attempt := (state->>'attempt')::uuid;
  if attempt is null or (state->>'amount')::integer <> 80000 then raise exception 'Wrong reservation or billing amount'; end if;
  if public.hire_bank_stripe_checkout('reserve',invoice_id,company,null,null,null) is distinct from state then
    raise exception 'A repeated request changed the attempt';
  end if;
  begin
    update private.hire_bank_invoices set paid_at=now(), payment_reference='QA-BANK' where id=invoice_id;
    raise exception 'Manual settlement succeeded during Checkout';
  exception when invalid_parameter_value then null;
  end;
  if public.hire_bank_stripe_checkout('settle',invoice_id,null,attempt,'cs_test_FinancialFixture',80000) is not null
    or public.hire_bank_stripe_checkout('settle',invoice_id,null,attempt,session_id,50000) is not null then
    raise exception 'Test-mode or wrong-amount event settled a live invoice';
  end if;
  if public.hire_bank_stripe_checkout('attach',invoice_id,null,attempt,session_id,80000) is distinct from '{"ok":true}'::jsonb then
    raise exception 'Session could not be attached';
  end if;
  if public.hire_bank_stripe_checkout('expire',invoice_id,null,attempt,'cs_live_WrongSession',80000) is not null then
    raise exception 'Wrong session released an existing attempt';
  end if;
  if public.hire_bank_stripe_checkout('expire',invoice_id,null,attempt,session_id,80000) is distinct from '{"ok":true}'::jsonb then
    raise exception 'The expired attempt remained blocked';
  end if;
  state := public.hire_bank_stripe_checkout('reserve',invoice_id,company,null,null,null);
  if state->>'attempt' = attempt::text then raise exception 'An attempt was reused after expiration'; end if;
  attempt := (state->>'attempt')::uuid;
  if public.hire_bank_stripe_checkout('settle',invoice_id,null,attempt,'cs_live_FinalFixture',80000) is distinct from '{"ok":true}'::jsonb
    or public.hire_bank_stripe_checkout('settle',invoice_id,null,attempt,'cs_live_FinalFixture',80000) is distinct from '{"paid":true}'::jsonb
    or public.hire_bank_stripe_checkout('reserve',invoice_id,company,null,null,null) is distinct from '{"paid":true}'::jsonb then
    raise exception 'Settlement or duplicate delivery did not converge';
  end if;
  if not exists(select 1 from private.hire_bank_invoices where id=invoice_id and paid_at is not null and payment_reference='cs_live_FinalFixture') then
    raise exception 'Payment reference was not recorded';
  end if;
end;
$$;
rollback;
