import type { IncomingMessage, ServerResponse } from "node:http";
import { json } from "node:stream/consumers";

export const productController = (
  req: IncomingMessage,
  res: ServerResponse,
) => {
  const url = req.url;
  const method = req.method;
  if (url === "/product" && method === "GET") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ message: "There are all products", data: {name: "Apple macbook", Price: 2500000} }));
  }
};
