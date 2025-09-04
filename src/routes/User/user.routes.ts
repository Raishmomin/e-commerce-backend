import { Router } from "express";
import { getUserOne } from "../../Controller/User.Controller.ts";

const router = Router();

router.get("/:id", getUserOne);

export default router;
