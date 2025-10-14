import pool from '../config/db.js';

export async function createOrderTables(){
    const queryOrders = `
        CREATE TABLE IF NOT EXISTS orders (
            id SERIAL PRIMARY KEY,                     
            user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
            total_price NUMERIC(10, 2) NOT NULL,
            status VARCHAR(20) DEFAULT 'pending',
            created_at TIMESTAMP DEFAULT NOW()       
        );
    `;

    const queryOrderItems = `
        CREATE TABLE IF NOT EXISTS order_items(
            id SERIAL PRIMARY KEY,
            order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
            product_id INTEGER REFERENCES products(id),
            quantity INTEGER NOT NULL,
            price NUMERIC(10, 2) NOT NULL
        );
    `;

    await pool.query(queryOrders);
    await pool.query(queryOrderItems);

    console.log("Orders and OrderItems tables created or already exist.");
}

export async function createOrder(userId, items){
    const client = await pool.connect();

    try{
        await client.query('BEGIN');

        let total = 0;
        for(const item of items){
            const {rows: productRows} = await client.query(`
                SELECT * FROM products WHERE id = $1 FOR UPDATE`, [item.product_id]
            );
            const product = productRows[0];

            if(!product || product.is_deleted){
                throw new Error(`Product with ID ${item.product_id} not found`);
            }
            if(product.quantity_in_stock < item.quantity){
                throw new Error(`Not enough product ${product.name} in stock, available: ${product.quantity_in_stock}`);
            }

            total += Number(product.price) * item.quantity;

            await client.query(`
                UPDATE products SET quantity_in_stock = quantity_in_stock - $1
                WHERE id = $2
                `, [item.quantity, item.product_id]
            );
        }

        const orderResult = await client.query(`
            INSERT INTO orders (user_id, total_price)
            VALUES ($1, $2)
            RETURNING *`, [userId, total]
        );

        const orderId = orderResult.rows[0].id;

        for(const item of items){
            const {rows: productRows} = await client.query(`
                SELECT price FROM products WHERE id = $1`, [item.product_id]
            );

            const productPrice = productRows[0].price;

            await client.query(`
                INSERT INTO order_items (order_id, product_id, quantity, price)
                VALUES ($1, $2, $3, $4)
                `, [orderId, item.product_id, item.quantity, productPrice]
            );
        }

        await client.query('COMMIT');
        return orderResult.rows[0];

    } catch(error){

        await client.query('ROLLBACK');
        throw error;

    } finally{

        client.release();
        
    }
}

export async function getUserOrders(userId){
    const result = await pool.query(`
        SELECT o.*, oi.product_id, oi.quantity, oi.price
        FROM orders o
        JOIN order_items oi ON o.id = oi.order_id
        WHERE o.user_id = $1
        ORDER BY o.created_at DESC
        `, [userId]
    );
    return result.rows;
}

export async function getAllOrders(){
    const result = await pool.query(`
        SELECT o.*, u.name AS user_name, u.email
        FROM orders o
        JOIN users u ON o.user_id = u.id
        ORDER BY o.created_at DESC
    `);
    return result.rows;
}

export async function updateOrderStatus(orderId, status){
    const result = await pool.query(`
        UPDATE orders SET status = $1
        WHERE id = $2
        RETURNING *`, [status, orderId]
    );
    return result.rows[0];
}