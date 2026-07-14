import { Router } from "express";
import { userLogin, userSignup } from "../controllers/users.controller";
import { signout} from "../controllers/common.controller";
import { userMiddleware } from "../middleware";
import { listBlogs } from "../controllers/blogs.controller";

const router = Router();

router.post("/signup", userSignup);
router.post("/login", userLogin);
router.post("/signout", userMiddleware, signout);
router.get("/list", userMiddleware, listBlogs);


export default router;