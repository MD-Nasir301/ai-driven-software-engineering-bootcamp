import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: path.join(process.cwd(), ".env"),
});

const config = {
  connection_string: process.env.CONNECTIONSTRING as string,
  port: process.env.PORT,
  secret: process.env.JWT_SECRET,
  refresh_secret: process.env.JWT_REFRESH_SECRET,
  access_token_expires_in: process.env.JWT_ACCESS_EXPIRES_IN as string,
  refresh_token_expires_in: process.env.JWT_REFRESH_EXPIRES_IN as string,
};

export default config;
