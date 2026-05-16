import { PrismaService } from '../prisma/prisma.service';
export declare class DashboardService {
    private prisma;
    constructor(prisma: PrismaService);
    getStats(): Promise<{
        totalSalesToday: number;
        transactionsToday: number;
        lowStockCount: number;
        totalProducts: number;
        inventoryValue: number;
        lowStockAlerts: {
            id: number;
            name: string;
            sku: string;
            category: string;
            price: number;
            stock: number;
            minStock: number;
            createdAt: Date;
            updatedAt: Date;
        }[];
    }>;
}
