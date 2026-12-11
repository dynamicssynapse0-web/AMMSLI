-- AMMSLI - demandes d'adhesion en ligne
create table if not exists public.adhesion_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nom text not null,
  prenom text not null,
  ville text not null,
  pays text not null,
  telephone_whatsapp text,
  email text,
  surnom_supporter text,
  sports_preferes text
);

alter table public.adhesion_requests enable row level security;

-- Le serveur Node.js insere les demandes.
-- Avec SUPABASE_SERVICE_ROLE_KEY, la RLS est contournee cote serveur.
-- Si vous utilisez SUPABASE_ANON_KEY, cette policy autorise uniquement l'insertion,
-- jamais la lecture des demandes par le public.
do $$
begin
  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'adhesion_requests'
      and policyname = 'ammsli_adhesion_insert'
  ) then
    create policy ammsli_adhesion_insert
      on public.adhesion_requests
      for insert
      to anon, authenticated
      with check (true);
  end if;
end $$;

-- Aucune policy SELECT n'est creee : les donnees personnelles restent privees.
