import { Router } from "express";
import { adminLogin,adminSignup } from "../controllers/admins.controller";
import { signout} from "../controllers/common.controller";
import { adminMiddleware } from "../middleware";

const router = Router();

router.post("/signup", adminSignup);
router.post("/login", adminLogin);
router.post("/signout", adminMiddleware, signout);

export default router;