import { ProductsService } from './products.service';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    findAll(): Promise<{
        id: number;
        name: string;
        sku: string;
        category: string;
        price: number;
        stock: number;
        minStock: number;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: string): Promise<{
        id: number;
        name: string;
        sku: string;
        category: string;
        price: number;
        stock: number;
        minStock: number;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    create(data: any): Promise<{
        id: number;
        name: string;
        sku: string;
        category: string;
        price: number;
        stock: number;
        minStock: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: string, data: any): Promise<{
        id: number;
        name: string;
        sku: string;
        category: string;
        price: number;
        stock: number;
        minStock: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string): Promise<{
        id: number;
        name: string;
        sku: string;
        category: string;
        price: number;
        stock: number;
        minStock: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
