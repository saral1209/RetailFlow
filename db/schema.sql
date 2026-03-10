 -- Create tables for RetailFlow

CREATE TABLE stores (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

CREATE TABLE inventory (
    store_id INT REFERENCES stores(id),
    product_id INT REFERENCES products(id),
    stock INT NOT NULL,
    PRIMARY KEY (store_id, product_id)
);
