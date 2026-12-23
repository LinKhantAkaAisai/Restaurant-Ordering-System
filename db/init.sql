CREATE TABLE menu_items (
  id          SERIAL PRIMARY KEY,
  name        TEXT NOT NULL,
  category    TEXT NOT NULL,
  price_cents INT  NOT NULL CHECK (price_cents >= 0),
  description TEXT NOT NULL DEFAULT '',
  available   BOOLEAN NOT NULL DEFAULT true
);
CREATE TABLE orders (
  id         SERIAL PRIMARY KEY,
  public_id  UUID NOT NULL UNIQUE DEFAULT gen_random_uuid(),
  table_no   INT  NOT NULL CHECK (table_no BETWEEN 1 AND 100),
  status     TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','cooking','served')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE order_items (
  id           SERIAL PRIMARY KEY,
  order_id     INT NOT NULL REFERENCES orders ON DELETE CASCADE,
  menu_item_id INT NOT NULL REFERENCES menu_items,
  qty          INT NOT NULL CHECK (qty BETWEEN 1 AND 20),
  note         TEXT NOT NULL DEFAULT '',
  price_cents  INT NOT NULL
);

-- Live updates: tell the app whenever an order or the menu changes
CREATE FUNCTION notify_change() RETURNS trigger AS $$
BEGIN
  PERFORM pg_notify('changes', TG_TABLE_NAME);
  RETURN NULL;
END $$ LANGUAGE plpgsql;
CREATE TRIGGER orders_changed AFTER INSERT OR UPDATE ON orders
  FOR EACH STATEMENT EXECUTE FUNCTION notify_change();
CREATE TRIGGER menu_changed AFTER INSERT OR UPDATE ON menu_items
  FOR EACH STATEMENT EXECUTE FUNCTION notify_change();

INSERT INTO menu_items (name, category, price_cents, description, available) VALUES
('Charred Corn Quesadilla','Starters',650,'Roasted corn, smoked cheddar, pickled jalapeño.',true),
('Crispy Cauliflower Bites','Starters',700,'Chili-lime glaze, sesame, scallion.',true),
('Smoked Beef Brisket Bowl','Mains',1400,'12-hour smoked brisket, rice, slaw, house pickles.',true),
('Garden Herb Pasta','Mains',1250,'Tagliatelle, basil-pistachio pesto, parmesan.',true),
('Spicy Korean Fried Chicken','Mains',1350,'Gochujang glaze, sesame, pickled radish.',false),
('Grilled Salmon Teriyaki','Mains',1600,'Charred broccolini, sticky rice, citrus glaze.',true),
('Classic Tiramisu','Desserts',600,'Espresso-soaked ladyfingers, mascarpone.',true),
('Burnt Basque Cheesecake','Desserts',650,'Caramelized top, vanilla bean.',true),
('Iced Vietnamese Coffee','Drinks',450,'Condensed milk, dark roast.',true),
('House Lemonade','Drinks',350,'Fresh-pressed, mint.',true),
('Yuzu Soda','Drinks',400,'Sparkling, citrus.',true);