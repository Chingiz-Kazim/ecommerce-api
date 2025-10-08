import pool from '../config/db.js';


export async function createProductsTable(){
    const query = `
        CREATE TABLE IF NOT EXISTS products (
            id SERIAL PRIMARY KEY,                     -- уникальный идентификатор
            name VARCHAR(100) NOT NULL,                -- название товара (обязательное)
            description TEXT,                          -- описание товара
            price DECIMAL(10, 2) NOT NULL,             -- цена с двумя знаками
            quantity_in_stock INT NOT NULL DEFAULT 0,  -- количество на складе
            is_deleted BOOLEAN DEFAULT FALSE,          -- флаг мягкого удаления
            created_at TIMESTAMP DEFAULT NOW(),        -- время создания
            updated_at TIMESTAMP DEFAULT NOW()         -- время обновления
        );
    `;


    await pool.query(query);


    console.log("Products table created or already exists.");
}