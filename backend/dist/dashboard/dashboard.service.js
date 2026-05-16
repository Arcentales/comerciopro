"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let DashboardService = class DashboardService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getStats() {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const salesToday = await this.prisma.sale.findMany({
            where: { date: { gte: today } },
        });
        const totalSalesToday = salesToday.reduce((acc, sale) => acc + sale.total, 0);
        const transactionsToday = salesToday.length;
        const lowStockCount = await this.prisma.product.count({
            where: { stock: { lte: 10 } },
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
};
exports.DashboardService = DashboardService;
exports.DashboardService = DashboardService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DashboardService);
//# sourceMappingURL=dashboard.service.js.map