import { Router } from "express";
import { userControler } from "./user.controller";


const router = Router();

router.post("/", userControler.createUser );

export const  userRoute :Router = router;