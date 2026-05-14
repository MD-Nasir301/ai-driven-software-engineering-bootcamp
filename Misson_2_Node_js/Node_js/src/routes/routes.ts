import type { IncomingMessage, ServerResponse } from "node:http";
import { productController } from "../controllers/product.controller";

export const routeHandler = (req: IncomingMessage, res: ServerResponse) => {
  const url = req.url;
  const method = req.method;

  if (url === "/" && method === "GET") {
    res.writeHead(200, { "Content-type": "application/json" });
    res.end(JSON.stringify({ massage: "This is root route" }));
  } else if (url?.startsWith("/product")) {
    productController(req, res);
  } else {
    res.writeHead(404, { "Content-type": "application/json" });
    res.end(JSON.stringify({ massage: "Page not found!" }));
  }
};
