CREATE TABLE users(
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE,
    password VARCHAR(100)
);

CREATE TABLE products(
    id SERIAL PRIMARY KEY,
    productname VARCHAR(100),
    quantity INTEGER,
    price NUMERIC(10,2)
);