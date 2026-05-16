import { PrismaService } from '../prisma/prisma.service';
export declare class ProductsService {
    private prisma;
    constructor(prisma: PrismaService);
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
    findOne(id: number): Promise<{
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
    update(id: number, data: any): Promise<{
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
    remove(id: number): Promise<{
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
