const { pool } = require('../db');

export type InventoryItem = {
  storeId: number;
  storeName: string;
  productId: number;
  productName: string;
  quantity: number;
};

async function getInventory(): Promise<InventoryItem[]> {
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
    return result.rows;
  } catch (err) {
    throw new Error('Failed to fetch inventory: ' + (err as Error).message);
  }
}


export async function checkLowStock(storeId: number, productId: number): Promise<boolean> {
  try {
    const result = await pool.query(
      'SELECT quantity FROM inventory WHERE store_id = $1 AND product_id = $2',
      [storeId, productId]
    );
    if (result.rowCount === 0) {
      throw new Error('Inventory item not found');
    }
    return result.rows[0].quantity < 10;
  } catch (err) {
    throw new Error('Failed to check low stock: ' + (err as Error).message);
  }
}

// Remove this duplicate/invalid function definition
