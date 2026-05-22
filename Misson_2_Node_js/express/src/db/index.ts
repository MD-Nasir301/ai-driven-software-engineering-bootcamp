import { Pool } from "pg";
import config from "../config";

export const pool = new Pool({
  connectionString: config.connection_string,
});

export const initDB = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(50),      -- VARCART বদলে VARCHAR (সাইজ একটু বাড়িয়ে দিলাম)
        email VARCHAR(50) NOT NULL UNIQUE, -- ইউনিক থাকা ভালো
        password VARCHAR(100) NOT NULL,
        is_active BOOLEAN DEFAULT true, 
        age INT,
        role VARCHAR(10) DEFAULT 'user',
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      )
    `);

    await pool.query(`
        CREATE TABLE IF NOT EXISTS profiles (
        id SERIAL PRIMARY KEY, 
        user_id INT UNIQUE REFERENCES users(id) ON DELETE CASCADE,

        bio TEXT, 
        address TEXT, 
        phone VARCHAR(15),
        gender VARCHAR(10),
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW() 
        )
        `);

    console.log("Table 'users & profiles' created successfully! 🎉");
  } catch (error) {
    console.log("Database Error:", error);
  }
};
