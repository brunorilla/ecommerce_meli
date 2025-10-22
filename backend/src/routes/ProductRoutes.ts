import express from "express";
import { ProductController } from "../controllers/ProductController";
import { searchProductsValidation, getProductDetailValidation } from "../middleware/validators";

const router = express.Router();

router.get("/items", searchProductsValidation, ProductController.search);
router.get("/items/:id", getProductDetailValidation, ProductController.getDetail);

export default router;