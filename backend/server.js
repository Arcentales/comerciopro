const express = require('express');
const { PrismaClient } = require('@prisma/client');
const cors = require('cors');
require('dotenv').config();

const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// --- Dashboard Stats ---
app.get('/api/dashboard/stats', async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const salesToday = await prisma.sale.findMany({
      where: { date: { gte: today } }
    });

    const totalSalesToday = salesToday.reduce((acc, sale) => acc + sale.total, 0);
    const transactionsToday = salesToday.length;

    const lowStockCount = await prisma.product.count({
      where: { stock: { lte: prisma.product.minStock } }
    });

    const totalProducts = await prisma.product.count();
    const inventoryValue = await prisma.product.findMany().then(products => 
      products.reduce((acc, p) => acc + (p.price * p.stock), 0)
    );

    // Low stock alerts (top 5)
    const lowStockAlerts = await prisma.product.findMany({
      where: { stock: { lte: 10 } }, // Simplified for demo
      take: 5,
      orderBy: { stock: 'asc' }
    });

    res.json({
      totalSalesToday,
      transactionsToday,
      lowStockCount,
      totalProducts,
      inventoryValue,
      lowStockAlerts
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- Products CRUD ---
app.get('/api/products', async (req, res) => {
  try {
    const products = await prisma.product.findMany();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const product = await prisma.product.create({ data: req.body });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const product = await prisma.product.update({
      where: { id: parseInt(id) },
      data: req.body
    });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.product.delete({ where: { id: parseInt(id) } });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- Sales & POS ---
app.post('/api/sales', async (req, res) => {
  const { items, total, tax } = req.body;
  
  try {
    const result = await prisma.$transaction(async (tx) => {
      // 1. Create Sale
      const sale = await tx.sale.create({
        data: {
          total,
          tax,
          items: {
            create: items.map(item => ({
              productId: item.productId,
              quantity: item.quantity,
              price: item.price
            }))
          }
        }
      });

      // 2. Update Stock
      for (const item of items) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } }
        });
      }

      return sale;
    });

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/sales', async (req, res) => {
  try {
    const sales = await prisma.sale.findMany({
      include: { items: { include: { product: true } } },
      orderBy: { date: 'desc' }
    });
    res.json(sales);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
