import express from "express";
import  {getDashboardStats}  from "../controller/AdminLogin.js";
import { adminMiddleware } from "../middleware/AdminMiddleware.js";
import { protect } from "../middleware/prod_auth_middleware.js";


const router = express.Router();

router.get("/dashboard-stats", adminMiddleware, getDashboardStats);

export default router;