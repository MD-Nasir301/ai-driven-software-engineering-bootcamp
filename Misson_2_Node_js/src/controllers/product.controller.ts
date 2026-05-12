import type { IncomingMessage, ServerResponse } from "node:http";
import { json } from "node:stream/consumers";
import { readProduct } from "../service/product.service";

export const productController = async (
  req: IncomingMessage,
  res: ServerResponse,
) => {
  const url = req.url;
  const method = req.method;
  if (url === "/product" && method === "GET") {
    const products =  readProduct()
    res.writeHead(200, { "content-type": "application/json" });
    res.end(
      JSON.stringify({
        message: "There are all products",
        data: products,
      }),
    );
  }
};

