 -- Insert 5 stores
INSERT INTO stores (name) VALUES
('Store A'), ('Store B'), ('Store C'), ('Store D'), ('Store E');

-- Insert 20 products
INSERT INTO products (name) VALUES
('Product 1'), ('Product 2'), ('Product 3'), ('Product 4'), ('Product 5'),
('Product 6'), ('Product 7'), ('Product 8'), ('Product 9'), ('Product 10'),
('Product 11'), ('Product 12'), ('Product 13'), ('Product 14'), ('Product 15'),
('Product 16'), ('Product 17'), ('Product 18'), ('Product 19'), ('Product 20');

-- Populate inventory with initial stock (random 5-50)
INSERT INTO inventory (store_id, product_id, stock)
SELECT s.id, p.id, (5 + floor(random() * 46)::int)
FROM stores s CROSS JOIN products p;
