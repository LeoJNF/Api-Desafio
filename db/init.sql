-- Criar tabela orders e items (Postgres)
CREATE TABLE IF NOT EXISTS "Order" (
orderId VARCHAR(100) PRIMARY KEY,
value NUMERIC(12,2) NOT NULL,
creationDate TIMESTAMP WITH TIME ZONE NOT NULL
);


CREATE TABLE IF NOT EXISTS Items (
id SERIAL PRIMARY KEY,
orderId VARCHAR(100) NOT NULL REFERENCES "Order"(orderId) ON DELETE CASCADE,
productId INTEGER NOT NULL,
quantity INTEGER NOT NULL,
price NUMERIC(12,2) NOT NULL
);


-- índice para busca por orderId
CREATE INDEX IF NOT EXISTS idx_items_orderid ON Items(orderId);