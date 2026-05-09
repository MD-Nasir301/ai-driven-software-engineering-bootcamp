type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
  color?: string;
};

// প্রয়োজনীয় গুলো নিয়ে নেওয়া
type ProductSummary = Pick<Product, "id" | "name" | "price">;
// অপ্রয়োজনীয় গুলো বাদ দেওয়া
type ProductWithoutStock = Omit<Product, "stock">;
// বাধ্যতামূলক লাগবেই
type ProductDetails = Required<Product>;
// সব কিছু অপশনার করে দেওয়া
type Optional = Partial<Product>;
// Read only করে দেওয়া
type ReadOnlyProduct = Readonly<Product>;

// Record
const RecordType: Record<string, unknown> = {};
