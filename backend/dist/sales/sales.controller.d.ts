import { SalesService } from './sales.service';
export declare class SalesController {
    private readonly salesService;
    constructor(salesService: SalesService);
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
    create(data: any): Promise<{
        id: number;
        date: Date;
        total: number;
        tax: number;
    }>;
}
