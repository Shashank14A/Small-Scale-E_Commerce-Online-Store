import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Protect middleware — verifies token and attaches user info
export const protect = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    //  Fetch user from DB
    req.user = await prisma.user.findUnique({
      where: { id: decoded.userId },
    });

    if (!req.user) return res.status(404).json({ message: "User not found" });

    //Add userId to request for other controllers
    req.userId = req.user.id;

    next();
  } catch (error) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};

//Admin-only middleware
export const isAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied — admin only" });
  }
  next();
};
