
CREATE TABLE transactions (
  id SERIAL PRIMARY KEY,
  order_id VARCHAR(50),
  transaction_amount NUMERIC,
  merchant_pricing NUMERIC,
  partner_pricing NUMERIC,
  edviron_buying NUMERIC,
  payment_method VARCHAR(50),
  gateway VARCHAR(50),
  status VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
