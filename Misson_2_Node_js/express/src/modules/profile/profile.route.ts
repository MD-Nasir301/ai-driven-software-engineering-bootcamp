import { Router } from "express";
import { profileContrller } from "./profile.controller";

const router = Router();


router.post("/", profileContrller.createProfile )



export const profileRoute: Router = router;
