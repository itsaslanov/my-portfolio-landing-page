-- Storage setup for admin project image uploads.
-- Run this once in the database SQL Editor for an existing project.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-images',
  'portfolio-images',
  true,
  5242880,
  array[
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'image/avif'
  ]
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public portfolio images are readable" on storage.objects;
create policy "Public portfolio images are readable"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'portfolio-images');

drop policy if exists "Admins upload portfolio images" on storage.objects;
create policy "Admins upload portfolio images"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'portfolio-images'
  and exists (
    select 1 from public.profiles
    where profiles.id = auth.uid()
    and profiles.role = 'admin'
  )
);

drop policy if exists "Admins update portfolio images" on storage.objects;
create policy "Admins update portfolio images"
on storage.objects for update
to authenticated
using (
  bucket_id = 'portfolio-images'
  and exists (
    select 1 from public.profiles
    where profiles.id = auth.uid()
    and profiles.role = 'admin'
  )
)
with check (
  bucket_id = 'portfolio-images'
  and exists (
    select 1 from public.profiles
    where profiles.id = auth.uid()
    and profiles.role = 'admin'
  )
);

drop policy if exists "Admins delete portfolio images" on storage.objects;
create policy "Admins delete portfolio images"
on storage.objects for delete
to authenticated
using (
  bucket_id = 'portfolio-images'
  and exists (
    select 1 from public.profiles
    where profiles.id = auth.uid()
    and profiles.role = 'admin'
  )
);
