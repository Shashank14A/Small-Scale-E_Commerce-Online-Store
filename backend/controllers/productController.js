import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

//  Create product (Admin only)
export const createProduct = async (req, res) => {
  try {
    const { name, description, price, category, imageUrl } = req.body;

    const product = await prisma.product.create({
      data: { name, description, price: parseFloat(price), category, imageUrl },
    });

    res.status(201).json({ message: 'Product created successfully', product });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//  Get all products
export const getAllProducts = async (req, res) => {
  try {
    const products = await prisma.product.findMany();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Update product
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, category, imageUrl } = req.body;

    const product = await prisma.product.update({
      where: { id: Number(id) },
      data: { name, description, price: parseFloat(price), category, imageUrl },
    });

    res.json({ message: 'Product updated successfully', product });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Delete product
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    console.log('🧹 Trying to delete product ID:', id);

    const deleted = await prisma.product.delete({
      where: { id: Number(id) },
    });

    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    console.error('❌ Prisma error details:', err.message);
    console.error('🔍 Full error stack:', err);
    res.status(500).json({ error: err.message });
  }
};
