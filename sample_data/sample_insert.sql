
INSERT INTO transactions
(order_id, transaction_amount, merchant_pricing, partner_pricing, edviron_buying, payment_method, gateway, status)
VALUES
('TXN001', 10000, 250, 200, 150, 'UPI', 'Razorpay', 'SUCCESS'),
('TXN002', 15000, 420, 330, 270, 'Card', 'PayU', 'SUCCESS');
