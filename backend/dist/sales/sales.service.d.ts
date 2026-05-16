import { PrismaService } from '../prisma/prisma.service';
export declare class SalesService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<({
        items: ({
            product: {
                id: number;
                name: string;
                sku: string;
                category: string;
                price: number;
                stock: number;
                minStock: number;
                createdAt: Date;
                updatedAt: Date;
            };
        } & {
            id: number;
            price: number;
            quantity: number;
            productId: number;
            saleId: number;
        })[];
    } & {
        id: number;
        date: Date;
        total: number;
        tax: number;
    })[]>;
    create(data: {
        items: any[];
        total: number;
        tax: number;
    }): Promise<{
        id: number;
        date: Date;
        total: number;
        tax: number;
    }>;
}
