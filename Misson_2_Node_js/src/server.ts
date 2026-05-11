import { createServer, IncomingMessage, Server, ServerResponse } from "http";

const server: Server = createServer(
  (req: IncomingMessage, res: ServerResponse) => {
    //console.log(req.url); // / /user / products
    //  console.log(req.method); // GET POST  DELETE
    const url = req.url;
    const method = req.method;

    // if (url === "/" && method === "GET") {
    //   console.log("This is my root route");
    // }
    // if (url === "/home" && method === "GET") {
    //   console.log("This is Home Page");
    // }

    if (url === "/" && method === "GET") {
      res.writeHead(200, { "Content-type": "application/json" });
      res.end(JSON.stringify({ massage: "This is root route" }));
    } else if (url === "/product") {
      res.writeHead(200, { "Content-type": "application/json" });
      res.end(JSON.stringify({ massage: "This is Product route" }));
    } else if (url?.startsWith("/product")) {
      res.writeHead(200, { "Content-type": "application/json" });
      res.end(JSON.stringify({ massage: "This is Product route" }));
    } else {
      res.writeHead(404, { "Content-type": "application/json" });
      res.end(JSON.stringify({ massage: "Page not found!" }));
    }
  },
);

server.listen(5000, () => {
  console.log("Server is runing on the port 5000");
});
