import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import config from "./config";
import { userRoute } from "./modules/user/user.route";
import { profileRoute } from "./modules/profile/profile.route";

const app: Application = express();
const port = config.port;

app.use(express.json());
app.use(express.text());

app.use("/api/user", userRoute);
app.use("/api/profile", profileRoute);




export default app;
