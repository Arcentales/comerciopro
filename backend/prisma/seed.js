const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create Admin
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@comerciopro.com' },
    update: {},
    create: {
      email: 'admin@comerciopro.com',
      password: adminPassword,
      name: 'Admin ComercioPro',
      role: 'admin',
    },
  });
  console.log('Admin created:', admin.email);

  // Create Normal User
  const userPassword = await bcrypt.hash('user123', 10);
  const user = await prisma.user.upsert({
    where: { email: 'user@comerciopro.com' },
    update: {},
    create: {
      email: 'user@comerciopro.com',
      password: userPassword,
      name: 'Usuario Normal',
      role: 'user',
    },
  });
  console.log('User created:', user.email);

  // Create Sample Products
  const sampleProducts = [
    { name: 'MacBook Pro 14"', sku: 'PROD-8821', category: 'Electrónica', price: 1999, stock: 12, minStock: 5 },
    { name: 'AirPods Max', sku: 'PROD-9902', category: 'Audio', price: 549, stock: 3, minStock: 5 },
    { name: 'iPhone 15 Pro', sku: 'PROD-1022', category: 'Móviles', price: 999, stock: 45, minStock: 10 },
    { name: 'Apple Watch S9', sku: 'PROD-4431', category: 'Accesorios', price: 399, stock: 0, minStock: 5 },
    { name: 'Café Premium 500g', sku: 'CP-1029', category: 'Alimentos', price: 15.50, stock: 2, minStock: 10 },
    { name: 'Aceite de Oliva 1L', sku: 'AO-5521', category: 'Alimentos', price: 12.00, stock: 5, minStock: 15 },
  ];

  for (const product of sampleProducts) {
    await prisma.product.upsert({
      where: { sku: product.sku },
      update: product,
      create: product,
    });
  }
  console.log('Sample products created.');

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
