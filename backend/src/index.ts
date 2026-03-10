const express = require('express');
type Request = import('express').Request;
type Response = import('express').Response;
type NextFunction = import('express').NextFunction;
const { Pool } = require('pg');

// TypeScript types
type InventoryItem = {
  storeId: number;
  storeName: string;
  productId: number;
  productName: string;
  quantity: number;
};

type SaleRequest = {
  storeId: number;
  productId: number;
  quantitySold: number;
};

type ErrorResponse = {
  error: string;
};

// PostgreSQL connection
const pool = new Pool({
  user: 'your_pg_user',
  host: 'localhost',
  database: 'your_db',
  password: 'your_pg_password',
  port: 5432,
});

const app = express();
app.use(express.json());

// GET /inventory
app.get('/inventory', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await pool.query(`
      SELECT 
        s.id AS "storeId", s.name AS "storeName",
        p.id AS "productId", p.name AS "productName",
        i.quantity
      FROM inventory i
      JOIN stores s ON i.store_id = s.id
      JOIN products p ON i.product_id = p.id
      ORDER BY s.id, p.id
    `);
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
});

// POST /sale
app.post('/sale', async (req: Request, res: Response, next: NextFunction) => {
  const { storeId, productId, quantitySold } = req.body;
  if (!storeId || !productId || !quantitySold || quantitySold <= 0) {
    return res.status(400).json({ error: 'Invalid sale request' });
  }
  try {
    // Check current stock
    const stockResult = await pool.query(
      'SELECT quantity FROM inventory WHERE store_id = $1 AND product_id = $2',
      [storeId, productId]
    );
    if (stockResult.rowCount === 0) {
      return res.status(404).json({ error: 'Inventory item not found' });
    }
    const currentQuantity = stockResult.rows[0].quantity;
    if (currentQuantity < quantitySold) {
      return res.status(400).json({ error: 'Insufficient stock' });
    }
    // Update stock
    await pool.query(
      'UPDATE inventory SET quantity = quantity - $1 WHERE store_id = $2 AND product_id = $3',
      [quantitySold, storeId, productId]
    );
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

// Error handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});