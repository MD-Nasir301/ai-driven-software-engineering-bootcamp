import { createServer, IncomingMessage, Server, ServerResponse } from "http";

const server: Server = createServer(
  (req: IncomingMessage, res: ServerResponse) => {
     console.log("Request received");
  },
);

server.listen(5000, () => {
  console.log("Server is runing on the port 5000");
});
