const express = require('express');
const { Request, Response, NextFunction } = require('express');
import { pool } from './db';

const router = express.Router();

type TopProduct = {
  productId: number;
  productName: string;
  totalSold: number;
  week: string;
};

type LowStockStore = {
  storeId: number;
  storeName: string;
  lowStockCount: number;
};

type ErrorResponse = {
  error: string;
};

// GET /analytics/top-products
router.get('/top-products', async function (req: Request, res: Response<TopProduct[] | ErrorResponse>, next: NextFunction) {
    try {
      const result = await pool.query(`
      SELECT
        p.id AS "productId",
        p.name AS "productName",
        SUM(s.quantity_sold) AS "totalSold",
        TO_CHAR(s.sale_date, 'IYYY-IW') AS "week"
      FROM sales s
      JOIN products p ON s.product_id = p.id
      WHERE s.sale_date > NOW() - INTERVAL '8 weeks'
      GROUP BY p.id, p.name, week
      ORDER BY week DESC, totalSold DESC
      LIMIT 10
    `);
      res.json(result.rows);
    } catch (err) {
      next(err);
    }
  });

// GET /analytics/low-stock-stores
router.get('/low-stock-stores', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await pool.query(`
      SELECT
        s.id AS "storeId",
        s.name AS "storeName",
        COUNT(*) AS "lowStockCount"
      FROM inventory i
      JOIN stores s ON i.store_id = s.id
      WHERE i.quantity < 10
      GROUP BY s.id, s.name
      ORDER BY "lowStockCount" DESC
      LIMIT 10
    `);
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
});

export