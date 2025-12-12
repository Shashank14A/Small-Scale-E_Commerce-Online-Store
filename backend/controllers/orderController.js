import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

// User: Place an order
export const placeOrder = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const userId = req.userId; // comes from protect middleware

    const product = await prisma.product.findUnique({
      where: { id: Number(productId) },
    });

    if (!product) return res.status(404).json({ message: 'Product not found' });

    const total = product.price * (quantity || 1);

    const order = await prisma.order.create({
      data: {
        userId,
        productId,
        quantity,
        total,
      },
      include: {
        product: true,
        user: true,
      },
    });

    res.status(201).json({ message: 'Order placed successfully', order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to place order' });
  }
};

// Admin: Get all orders with user info
export const getAllOrders = async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      include: {
        user: { select: { id: true, name: true, email: true } },
        product: true,
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
};

//  User: Get own orders
export const getUserOrders = async (req, res) => {
  try {
    const userId = req.userId;
    const orders = await prisma.order.findMany({
      where: { userId },
      include: { product: true },
      orderBy: { createdAt: 'desc' },
    });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch user orders' });
  }
};

// User: Cancel own order
export const deleteOrder = async (req, res) => {
  try {
    const userId = req.userId;
    const { id } = req.params;

    const order = await prisma.order.findUnique({ where: { id: Number(id) } });

    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (order.userId !== userId)
      return res
        .status(403)
        .json({ message: 'You can only cancel your own orders' });

    await prisma.order.delete({ where: { id: Number(id) } });
    res.json({ message: 'Order cancelled successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to cancel order' });
  }
};
