import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import config from "./config";
import { userRoute } from "./modules/user/user.route";
import { profileRoute } from "./modules/profile/profile.route";
import { authRoute } from "./modules/auth/auth.route";

const app: Application = express();
const port = config.port;

app.use(express.json());
app.use(express.text());

app.use("/api/user", userRoute);
app.use("/api/profile", profileRoute);
app.use("/api/auth", authRoute);



export default app;
