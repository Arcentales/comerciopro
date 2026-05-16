import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getStats() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const salesToday = await this.prisma.sale.findMany({
      where: { date: { gte: today } },
    });

    const totalSalesToday = salesToday.reduce((acc, sale) => acc + sale.total, 0);
    const transactionsToday = salesToday.length;

    const lowStockCount = await this.prisma.product.count({
      where: { stock: { lte: 10 } }, // Using fixed value for simplicity
    });

    const totalProducts = await this.prisma.product.count();
    
    const products = await this.prisma.product.findMany();
    const inventoryValue = products.reduce((acc, p) => acc + p.price * p.stock, 0);

    const lowStockAlerts = await this.prisma.product.findMany({
      where: { stock: { lte: 10 } },
      take: 5,
      orderBy: { stock: 'asc' },
    });

    return {
      totalSalesToday,
      transactionsToday,
      lowStockCount,
      totalProducts,
      inventoryValue,
      lowStockAlerts,
    };
  }
}
