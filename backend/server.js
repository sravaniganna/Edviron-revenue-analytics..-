
// Backend - PostgreSQL Version
// Run:
// npm install express cors pg dotenv
// node server.js

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASS,
  port: process.env.DB_PORT,
});

app.get('/api/metrics', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        COUNT(*) as total_transactions,
        SUM(transaction_amount) as total_gmv,
        SUM(merchant_pricing - partner_pricing) as erp_revenue,
        SUM(partner_pricing - edviron_buying) as edviron_net,
        SUM((merchant_pricing - partner_pricing) + 
            (partner_pricing - edviron_buying)) as edviron_gross
      FROM transactions;
    `);

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));
