import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Admin Dashboard Stats
export const getAdminStats = async (req, res) => {
  try {
    const userCount = await prisma.user.count();
    const productCount = await prisma.product.count();
    const orderCount = await prisma.order.count();

    res.json({
      users: userCount,
      products: productCount,
      orders: orderCount,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
