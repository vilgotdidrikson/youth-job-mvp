alter table public.employment_records alter column start_date drop not null;

-- Keep the existing registration and disclosure guards, with null-safe date comparisons.
do $migration$
declare
  definition text;
  updated text;
begin
  definition := pg_get_functiondef('private.recruitment_action_before_hire_invoice(text,uuid,jsonb)'::regprocedure);
  if strpos(definition, 'or date_value is null or date_value<date ''2000-01-01'' or date_value>current_date+730') = 0
    or strpos(definition, 'and e.start_date=date_value and') = 0 then
    raise exception 'Unexpected employment registration definition';
  end if;
  updated := replace(definition,
    'or date_value is null or date_value<date ''2000-01-01'' or date_value>current_date+730',
    'or (date_value is not null and (date_value<date ''2000-01-01'' or date_value>current_date+730))');
  updated := replace(updated, 'and e.start_date=date_value and', 'and e.start_date is not distinct from date_value and');
  updated := replace(updated, 'Ange befattning och ett giltigt startdatum.', 'Ange en befattning och kontrollera ett eventuellt startdatum.');
  updated := replace(updated, 'Kontrollera befattning och startdatum tillsammans.', 'Stäm av anställningsuppgifterna tillsammans.');
  updated := replace(updated,
    $old$Granska uppgifterna och välj om erfarenheten ska visas på din profil och i ditt CV.',
      '/chats?match='||m.id::text);$old$,
    $new$Granska uppgifterna och välj om erfarenheten ska visas på din profil och i ditt CV.',
      '/chats?match='||m.id::text||'&employment=1');$new$);
  if strpos(updated, '&employment=1') = 0 then
    raise exception 'Unexpected employment notification definition';
  end if;
  execute updated;

  definition := pg_get_functiondef('private.get_verified_experience(uuid,uuid)'::regprocedure);
  updated := replace(definition,
    $old$e.start_date::text=item->'value'->>'start_date'$old$,
    $new$(e.start_date::text is not distinct from (item->'value'->>'start_date'))$new$);
  if updated = definition then raise exception 'Unexpected verified experience definition'; end if;
  execute updated;
end
$migration$;

-- Return the employment reference only to the company that owns the invoice.
do $migration$
declare
  definition text;
  updated text;
begin
  definition := pg_get_functiondef('private.list_hire_test_invoices(boolean)'::regprocedure);
  updated := replace(definition, $old$'id',i.id,'amount_ore'$old$,
    $new$'id',i.id,'match_id',case when p_admin is not true and i.company_user_id=auth.uid() then i.match_id end,'amount_ore'$new$);
  if updated = definition then raise exception 'Unexpected test invoice list definition'; end if;
  execute updated;

  definition := pg_get_functiondef('public.list_hire_bank_invoices(boolean)'::regprocedure);
  updated := replace(definition, $old$jsonb_build_object('invoice_email',$old$,
    $new$jsonb_build_object('match_id',case when p_admin is not true and i.company_user_id=auth.uid() then i.match_id end,'invoice_email',$new$);
  if updated = definition then raise exception 'Unexpected bank invoice list definition'; end if;
  execute updated;
end
$migration$;

create or replace function public.get_recruitment_invoice_status(p_match_id uuid)
returns text language sql stable security definer set search_path = '' as $$
  select case
    when i.held_at is not null or b.held_at is not null then 'held'
    when i.paid_at is not null or b.paid_at is not null then 'paid'
    when i.issued_on is not null or b.invoice_number is not null then 'issued'
    when i.id is not null or b.id is not null then 'pending'
    else 'none'
  end
  from public.employment_records e
  left join private.hire_test_invoices i on i.match_id=e.match_id and i.company_user_id=e.company_user_id
  left join private.hire_bank_invoices b on b.match_id=e.match_id and b.company_user_id=e.company_user_id
  where e.match_id=p_match_id and e.company_user_id=auth.uid();
$$;

notify pgrst, 'reload schema';
