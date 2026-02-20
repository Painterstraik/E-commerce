alter table profiles enable row level security;
alter table categories enable row level security;
alter table products enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table price_offers enable row level security;
alter table newsletter_subscribers enable row level security;
alter table newsletter_campaign_meta enable row level security;

-- profiles: user can read/write own
create policy "Profiles can view own" on profiles
  for select using (auth.uid() = id);

create policy "Profiles can update own" on profiles
  for update using (auth.uid() = id);

create policy "Profiles can insert own" on profiles
  for insert with check (auth.uid() = id);

-- categories/products: public read, write only service role
create policy "Categories are viewable" on categories
  for select using (true);

create policy "Products are viewable" on products
  for select using (true);

create policy "Categories admin write" on categories
  for all using (auth.role() = 'service_role') with check (auth.role() = 'service_role');

create policy "Products admin write" on products
  for all using (auth.role() = 'service_role') with check (auth.role() = 'service_role');

-- orders/order_items: user can read own orders and insert own
create policy "Orders view own" on orders
  for select using (auth.uid() = user_id);

create policy "Orders insert own" on orders
  for insert with check (auth.uid() = user_id);

create policy "Order items view own" on order_items
  for select using (
    exists (select 1 from orders where orders.id = order_items.order_id and orders.user_id = auth.uid())
  );

create policy "Order items insert own" on order_items
  for insert with check (
    exists (select 1 from orders where orders.id = order_items.order_id and orders.user_id = auth.uid())
  );

-- price_offers: public read, admin write only
create policy "Price offers viewable" on price_offers
  for select using (true);

create policy "Price offers admin write" on price_offers
  for all using (auth.role() = 'service_role') with check (auth.role() = 'service_role');

-- newsletter: allow insert only
create policy "Newsletter insert" on newsletter_subscribers
  for insert with check (true);

create policy "Newsletter admin read" on newsletter_subscribers
  for select using (auth.role() = 'service_role');

create policy "Newsletter admin write" on newsletter_subscribers
  for update using (auth.role() = 'service_role') with check (auth.role() = 'service_role');

create policy "Newsletter campaign meta admin" on newsletter_campaign_meta
  for all using (auth.role() = 'service_role') with check (auth.role() = 'service_role');
