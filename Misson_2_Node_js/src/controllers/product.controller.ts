import type { IncomingMessage, ServerResponse } from "node:http";
import { json } from "node:stream/consumers";
import { readProduct } from "../service/product.service";
import type  {Product}  from "../types/product.type";
export const productController = async (
  req: IncomingMessage,
  res: ServerResponse,
) => {
  const url = req.url;
  const method = req.method;
  const urlParts = url?.split("/");
  const productId =
    urlParts && urlParts[1] === "product" ? Number(urlParts[2]) : null;
  console.log("This is the actual id of product:", productId);
  // Get All Products
  if (url === "/product" && method === "GET") {
    const products = readProduct();
    res.writeHead(200, { "content-type": "application/json" });
    res.end(
      JSON.stringify({
        message: "There are all products",
        data: products,
      }),
    );
    // Get single product 
  } else if (method === "GET" && productId !== null) {
    const products = readProduct();
     const product = products.find((p:Product) => p.id === productId)
    res.writeHead(200, { "content-type": "application/json" });
    res.end(
      JSON.stringify({
        message: "There are all products",
        data: product,
      }),
    );
  }
};
