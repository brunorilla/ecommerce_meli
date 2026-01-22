import { Router } from "express";
import { ProductController } from "../controllers/ProductController";

const router = Router();

router.get("/items", ProductController.search);
router.get("/items/:id", ProductController.getDetail);

export default router;