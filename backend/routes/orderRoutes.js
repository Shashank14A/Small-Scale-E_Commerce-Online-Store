import express from "express";
import { protect, isAdmin } from "../middleware/authMiddleware.js";
import {
  placeOrder,
  getUserOrders,
  getAllOrders,
  deleteOrder,
} from "../controllers/orderController.js";

const router = express.Router();

// 🧍 User
router.post("/", protect, placeOrder);
router.get("/myorders", protect, getUserOrders);
router.delete("/:id", protect, deleteOrder);

// 🧑‍💼 Admin
router.get("/admin/all", protect, isAdmin, getAllOrders);

export default router;
