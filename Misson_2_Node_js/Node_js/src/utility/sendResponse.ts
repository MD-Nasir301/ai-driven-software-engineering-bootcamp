import { ServerResponse } from "node:http";

export const sendResponse = (
  statusCode: number,
  res: ServerResponse,
  success: Boolean,
  message: string,
  data?: any,
) => {
  const response = {
    statusCode,
    success,
    message,
    data,
  };

  res.writeHead(statusCode, { "content-type": "application/ json" });
  res.end(JSON.stringify(response));
};
