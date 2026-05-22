import { Router } from "express";
import { userControler } from "./user.controller";
import auth from "../../middleware/auth";
import { USER_ROLE } from "../../types";

const router = Router();

router.post("/", userControler.createUser);

router.get("/", auth(USER_ROLE.admin, USER_ROLE.agent), userControler.getAllUsers);

router.get("/:id", userControler.getSingleUser);

router.put("/:id", userControler.updateUser);

router.delete("/:id", userControler.deleteUser);

export const userRoute: Router = router;
