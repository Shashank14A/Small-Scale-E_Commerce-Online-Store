import express from "express";
import {
  register,
  login,
  getallusers,
  updateuser,
  deleteUser,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/users", getallusers);
router.put("/users/:id", updateuser);
router.delete("/users/:id", deleteUser);

export default router;
