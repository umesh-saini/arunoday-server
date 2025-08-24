import { Router } from "express";
import UserRoutes from "./modules/user/user.route";
import AuthRoutes from "./modules/auth/auth.routes";
import { authMiddleware } from "./middlewares/auth.middleware";

const router = Router();

router.use("/auth", AuthRoutes);

router.use(authMiddleware)
router.use("/users", UserRoutes);

export default router;
