import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { Pool } from "pg";

const app: Application = express();
const port = 5000;

app.use(express.json());
app.use(express.text());
const pool = new Pool({
  connectionString:
    "postgresql://neondb_owner:npg_5s3gluStWJBP@ep-billowing-art-aqnzuwfe-pooler.c-8.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
});

const initDB = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(50),      -- VARCART বদলে VARCHAR (সাইজ একটু বাড়িয়ে দিলাম)
        email VARCHAR(50) NOT NULL UNIQUE, -- ইউনিক থাকা ভালো
        password VARCHAR(100) NOT NULL,
        is_active BOOLEAN DEFAULT true, 
        age INT,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      )
    `);
    console.log("Table 'users' created successfully! 🎉");
  } catch (error) {
    console.log("Database Error:", error);
  }
};
initDB();

app.get("/", (req: Request, res: Response) => {
  // res.send("Hello World!");
  res.status(200).json({
    message: "Express Server",
    author: "Next Level",
  });
});

app.post("/", async (req: Request, res: Response) => {
  //console.log(req.body);
  const { name, email, age, password } = req.body;
  const result = await pool.query(
    `
    INSERT INTO users(name, email, age, password) VALUES($1, $2, $3, $4)
    RETURNING *
    `,
    [name, email, age, password],
  );

  try {
    res.status(200).json({
      message: "Created successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
      data: error,
    });
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
