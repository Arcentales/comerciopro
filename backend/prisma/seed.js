const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const products = [
    { name: 'MacBook Pro 14"', sku: 'PROD-8821', category: 'Electrónica', price: 1999.00, stock: 12, minStock: 5 },
    { name: 'AirPods Max', sku: 'PROD-9902', category: 'Audio', price: 549.00, stock: 3, minStock: 5 },
    { name: 'iPhone 15 Pro', sku: 'PROD-1022', category: 'Móviles', price: 999.00, stock: 45, minStock: 10 },
    { name: 'Apple Watch Series 9', sku: 'PROD-4431', category: 'Accesorios', price: 399.00, stock: 0, minStock: 10 },
    { name: 'Café Premium 500g', sku: 'CP-1029', category: 'Alimentos', price: 15.00, stock: 2, minStock: 10 },
    { name: 'Aceite de Oliva 1L', sku: 'AO-5521', category: 'Alimentos', price: 25.00, stock: 5, minStock: 15 },
    { name: 'Agua Mineral 600ml', sku: 'AM-9003', category: 'Alimentos', price: 1.50, stock: 8, minStock: 50 },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { sku: product.sku },
      update: {},
      create: product,
    });
  }

  console.log('Seed data created!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
