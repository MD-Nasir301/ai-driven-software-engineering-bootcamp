import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import config from "./config";
import { userRoute } from "./modules/user/user.route";
import { profileRoute } from "./modules/profile/profile.route";
import { authRoute } from "./modules/auth/auth.route";
import fs from "fs"

const app: Application = express();
const port = config.port;
 
app.use(express.json());
app.use(express.text());

app.use((req, res, next) => {
  const log = `\nMethod : ${req.method} || URL : ${req.url} || Time : ${Date.now()}\n`
  fs.appendFile("Logging.txt", log, (err)=>{console.log(err)})
  next();
});


app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

app.use("/api/user", userRoute);
app.use("/api/profile", profileRoute);
app.use("/api/auth", authRoute);

export default app;

