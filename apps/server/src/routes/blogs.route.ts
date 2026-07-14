import { Router } from "express";
import { createBlog, updateBlog, deleteBlog, listBlogs } from "../controllers/blogs.controller";
import { adminMiddleware } from "../middleware";

const router = Router();

router.post("/create", createBlog);
router.put("/update/:id", adminMiddleware, updateBlog);
router.delete("/delete/:id", adminMiddleware, deleteBlog);
router.get("/list", adminMiddleware, listBlogs);

export default router;