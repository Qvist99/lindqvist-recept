CREATE TYPE recipe_tags AS ENUM ('frukost', 'lunch', 'middag', 'dessert', 'soppa', 'brod', 'bakverk', 'drycker', 'snack');

CREATE TABLE recipes(
    "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    "name" TEXT NOT NULL,
    "description" TEXT,
    "tags" recipe_tags[], 
    "ingredients" JSONB NOT NULL,
    "instructions" JSONB NOT NULL,
    "notes" JSONB,
    "breadcrumbs" JSONB
);

ALTER TABLE recipes ENABLE ROW LEVEL SECURITY;


create policy "Enable read access for all users"
on "public"."recipes"
for select
using (true);

create policy "Enable insert for authenticated users"
on public.recipes
for insert
to authenticated
with check (true);

create policy "Enable update for authenticated users"
on public.recipes
for update
to authenticated
using (true)
with check (true);

create policy "Enable delete for authenticated users"
on public.recipes
for delete
to authenticated
using (true);
