-- Keep existing stored levels readable and accept a language name by itself.
do $$
declare definition text; updated text;
begin
  select pg_get_functiondef('public.valid_recruitment_profile(jsonb)'::regprocedure) into definition;
  updated := replace(definition,
    'length(btrim(item->>''level'')) not between 1 and 30',
    'length(btrim(item->>''level'')) > 30');
  if updated = definition then raise exception 'Unexpected recruitment profile validator'; end if;
  execute updated;
end $$;

-- Questions are shared by the request path and the scheduled assessment worker.
do $$
declare definition text; updated text;
begin
  select pg_get_functiondef('private.application_followup_question(text)'::regprocedure) into definition;
  updated := replace(definition, ' Ange gärna din nivå i tal och skrift.', '');
  if updated = definition then raise exception 'Unexpected follow-up question formatter'; end if;
  execute updated;
end $$;
