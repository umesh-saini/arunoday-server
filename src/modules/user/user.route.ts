import { Router } from "express";
import { getUsers, getUserById, updateUser } from "./user.controller";
import { adminMiddleware } from "../../middlewares/auth.middleware";

const router = Router();

// User routes
router.get("/:id", getUserById);
router.put("/:id", updateUser);

// Admin routes
router.use(adminMiddleware);
router.get("/", getUsers);

export default router;
