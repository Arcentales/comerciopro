import { DashboardService } from './dashboard.service';
export declare class DashboardController {
    private readonly dashboardService;
    constructor(dashboardService: DashboardService);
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
