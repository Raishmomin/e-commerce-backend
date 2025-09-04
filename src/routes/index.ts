import { Router } from "express";
import userRoutes from "./User/user.routes.ts";

const router = Router();

router.use("/users", userRoutes);

export default router;
