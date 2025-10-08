import pool from '../config/db.js';

export async function getAllProducts() {
    const result = await pool.query(`
        SELECT * FROM products
        WHERE is_deleted = FALSE
        ORDER BY id DESC
    `);
    return result.rows;
}

export  async function getProductById(id){
    const product = await pool.query(`
        SELECT * FROM products WHERE id = $1 AND is_deleted = FALSE`, [id]
    );
    return product.rows[0];
}

export async function createProduct({ name, description, price, quantity_in_stock }) {
  const result = await pool.query(
    `INSERT INTO products (name, description, price, quantity_in_stock)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [name, description, price, quantity_in_stock]
  );
  return result.rows[0];
}

export async function updateProduct(id, { name, description, price, quantity_in_stock }) {
  const result = await pool.query(
    `UPDATE products
     SET name = $1, description = $2, price = $3, quantity_in_stock = $4, updated_at = NOW()
     WHERE id = $5 AND is_deleted = FALSE
     RETURNING *`,
    [name, description, price, quantity_in_stock, id]
  );
  return result.rows[0];
}

export async function deleteProduct(id) {
    const result = await pool.query(`
        UPDATE products
        SET is_deleted = TRUE, updated_at = NOW()
        WHERE id = $1 AND is_deleted = FALSE
        RETURNING *`, [id]
    );
    return result.rows[0];
}