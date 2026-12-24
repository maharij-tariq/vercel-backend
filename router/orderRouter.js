import express from "express";
import { createModel, getOrders, getUserOrders } from "../controller/Order.js";
import { protect } from "../middleware/prod_auth_middleware.js";

const router = express.Router();

router.post("/add",protect, createModel);
router.get("/",protect, getOrders);
router.get("/:userId",protect,getUserOrders);

export default router;