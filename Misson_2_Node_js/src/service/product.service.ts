import fs from "fs";
import path from "path";

const filepath = path.join(process.cwd(), "./src/database/db.json");

export const readProduct = () => {

  const product = fs.readFileSync(filepath, "utf-8");
  return JSON.parse(product);
};
