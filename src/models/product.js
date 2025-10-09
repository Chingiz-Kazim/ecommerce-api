import pool from '../config/db.js';


export async function createProductsTable(){
    const query = `
        CREATE TABLE IF NOT EXISTS products (
            id SERIAL PRIMARY KEY,                     
            name VARCHAR(100) NOT NULL,                
            description TEXT,                          
            price DECIMAL(10, 2) NOT NULL,             
            quantity_in_stock INT NOT NULL DEFAULT 0,  
            is_deleted BOOLEAN DEFAULT FALSE,          
            created_at TIMESTAMP DEFAULT NOW(),        
            updated_at TIMESTAMP DEFAULT NOW()         
        );
    `;


    await pool.query(query);


    console.log("Products table created or already exists.");
}