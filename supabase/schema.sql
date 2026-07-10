-- ============================================================================
-- Acuña Legal & Realty — Esquema de base de datos (Supabase / Postgres)
-- ============================================================================
-- Cómo aplicarlo:
--   1. Abre tu proyecto en https://supabase.com/dashboard
--   2. Ve a "SQL Editor" → "New query"
--   3. Pega este archivo completo y ejecútalo.
-- ============================================================================

-- Extensión para generar UUIDs
create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- Tabla: properties
-- ----------------------------------------------------------------------------
create table if not exists public.properties (
  id                 uuid primary key default gen_random_uuid(),
  title              text not null,
  slug               text not null unique,
  internal_code      text not null unique,
  property_type      text not null check (
    property_type in ('casa','departamento','terreno','oficina','local_comercial','edificio','finca')
  ),
  price              numeric(14,2) not null check (price >= 0),
  negotiable         boolean not null default false,
  city               text not null,
  sector             text not null,
  reference_address  text,
  land_area          numeric(10,2),
  construction_area  numeric(10,2),
  bedrooms           integer check (bedrooms >= 0),
  bathrooms          integer check (bathrooms >= 0),
  parking_spaces     integer check (parking_spaces >= 0),
  description        text not null,
  features           text[] not null default '{}',
  status             text not null default 'disponible' check (
    status in ('disponible','reservada','vendida')
  ),
  featured           boolean not null default false,
  main_image_url     text,
  youtube_url        text,
  tiktok_url         text,
  maps_url           text,
  contact_phone      text not null,
  published          boolean not null default false,
  is_demo            boolean not null default false,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

create index if not exists properties_city_idx on public.properties (city);
create index if not exists properties_sector_idx on public.properties (sector);
create index if not exists properties_type_idx on public.properties (property_type);
create index if not exists properties_status_idx on public.properties (status);
create index if not exists properties_published_idx on public.properties (published);
create index if not exists properties_featured_idx on public.properties (featured);

-- ----------------------------------------------------------------------------
-- Tabla: property_images
-- ----------------------------------------------------------------------------
create table if not exists public.property_images (
  id             uuid primary key default gen_random_uuid(),
  property_id    uuid not null references public.properties (id) on delete cascade,
  image_url      text not null,
  alt_text       text,
  display_order  integer not null default 0,
  created_at     timestamptz not null default now()
);

create index if not exists property_images_property_id_idx
  on public.property_images (property_id);

-- ----------------------------------------------------------------------------
-- Tabla: contact_messages (formulario de contacto)
-- ----------------------------------------------------------------------------
create table if not exists public.contact_messages (
  id                        uuid primary key default gen_random_uuid(),
  name                      text not null,
  phone                     text not null,
  email                     text not null,
  service_of_interest       text,
  message                   text not null,
  accepted_privacy_policy   boolean not null default false,
  created_at                timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- Tabla: admin_users (perfil extendido de administradores del panel)
-- ----------------------------------------------------------------------------
create table if not exists public.admin_users (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null unique references auth.users (id) on delete cascade,
  full_name   text not null,
  created_at  timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- Trigger: actualizar updated_at automáticamente
-- ----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists properties_set_updated_at on public.properties;
create trigger properties_set_updated_at
  before update on public.properties
  for each row execute function public.set_updated_at();

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================
alter table public.properties enable row level security;
alter table public.property_images enable row level security;
alter table public.contact_messages enable row level security;
alter table public.admin_users enable row level security;

-- Lectura pública SOLO de propiedades publicadas
drop policy if exists "Público puede ver propiedades publicadas" on public.properties;
create policy "Público puede ver propiedades publicadas"
  on public.properties for select
  to anon, authenticated
  using (published = true);

-- Los administradores autenticados pueden ver, crear, editar y eliminar todo
drop policy if exists "Admins pueden gestionar propiedades" on public.properties;
create policy "Admins pueden gestionar propiedades"
  on public.properties for all
  to authenticated
  using (exists (select 1 from public.admin_users where user_id = auth.uid()))
  with check (exists (select 1 from public.admin_users where user_id = auth.uid()));

-- Imágenes: lectura pública si la propiedad está publicada
drop policy if exists "Público puede ver imágenes de propiedades publicadas" on public.property_images;
create policy "Público puede ver imágenes de propiedades publicadas"
  on public.property_images for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.properties p
      where p.id = property_images.property_id and p.published = true
    )
  );

drop policy if exists "Admins pueden gestionar imágenes" on public.property_images;
create policy "Admins pueden gestionar imágenes"
  on public.property_images for all
  to authenticated
  using (exists (select 1 from public.admin_users where user_id = auth.uid()))
  with check (exists (select 1 from public.admin_users where user_id = auth.uid()));

-- Mensajes de contacto: cualquiera puede insertar, solo admins pueden leer
drop policy if exists "Cualquiera puede enviar un mensaje de contacto" on public.contact_messages;
create policy "Cualquiera puede enviar un mensaje de contacto"
  on public.contact_messages for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Solo admins pueden leer mensajes de contacto" on public.contact_messages;
create policy "Solo admins pueden leer mensajes de contacto"
  on public.contact_messages for select
  to authenticated
  using (exists (select 1 from public.admin_users where user_id = auth.uid()));

-- admin_users: cada admin solo puede ver su propia fila
drop policy if exists "Admin puede ver su propio perfil" on public.admin_users;
create policy "Admin puede ver su propio perfil"
  on public.admin_users for select
  to authenticated
  using (user_id = auth.uid());

-- ============================================================================
-- Storage: bucket para imágenes de propiedades
-- ============================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'property-images',
  'property-images',
  true,
  8388608, -- 8 MB por archivo
  array['image/jpeg','image/png','image/webp']
)
on conflict (id) do nothing;

drop policy if exists "Lectura pública de imágenes de propiedades" on storage.objects;
create policy "Lectura pública de imágenes de propiedades"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'property-images');

drop policy if exists "Admins pueden subir imágenes de propiedades" on storage.objects;
create policy "Admins pueden subir imágenes de propiedades"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'property-images'
    and exists (select 1 from public.admin_users where user_id = auth.uid())
  );

drop policy if exists "Admins pueden eliminar imágenes de propiedades" on storage.objects;
create policy "Admins pueden eliminar imágenes de propiedades"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'property-images'
    and exists (select 1 from public.admin_users where user_id = auth.uid())
  );

-- ============================================================================
-- Cómo crear tu primer administrador (después de ejecutar este script):
--   1. Ve a Authentication → Users → "Add user" y crea tu usuario con
--      correo y contraseña.
--   2. Copia el UUID del usuario creado.
--   3. Ejecuta en el SQL Editor:
--        insert into public.admin_users (user_id, full_name)
--        values ('PEGA-AQUI-EL-UUID', 'Tu nombre completo');
-- ============================================================================
