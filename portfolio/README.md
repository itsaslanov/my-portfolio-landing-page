# Portfolio

Next.js portfolio site with database-backed public content and an admin editor.

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Database

Create a database auth user first, then run `supabase/schema.sql` in the SQL Editor. Update the `admin_email` value at the bottom of the schema if your admin login email is different. For an existing database that already has content, run `supabase/storage-images.sql` once to add the image upload bucket without reseeding portfolio rows.

Local environment variables live in `.env.local`; use `.env.example` as the template.

## Checks

```bash
npm run lint
npm run build
```
