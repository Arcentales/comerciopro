import React, { useState, useEffect } from 'react';
import { api, type Product } from '../../lib/api';

export default function InventoryTable() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await api.getProducts();
      setProducts(data);
    } catch {
      // Mock data if API fails
      setProducts([
        { id: 1, name: 'MacBook Pro 14"', sku: 'PROD-8821', category: 'Electrónica', price: 1999, stock: 12, minStock: 5 },
        { id: 2, name: 'AirPods Max Space Gray', sku: 'PROD-9902', category: 'Audio', price: 549, stock: 3, minStock: 5 },
        { id: 3, name: 'iPhone 15 Pro', sku: 'PROD-1022', category: 'Móviles', price: 999, stock: 45, minStock: 10 },
        { id: 4, name: 'Apple Watch Series 9', sku: 'PROD-4431', category: 'Accesorios', price: 399, stock: 0, minStock: 5 },
      ]);
    }
  };

  const getStockStatus = (stock: number, minStock: number) => {
    if (stock === 0) return { label: 'Agotado', class: 'bg-gray-200 text-gray-500' };
    if (stock <= minStock) return { label: 'Stock Bajo', class: 'bg-error-container/30 text-error' };
    return { label: 'Disponible', class: 'bg-secondary-container/30 text-secondary' };
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden">
      {/* Table Filters */}
      <div className="p-md border-b border-outline-variant flex flex-col sm:flex-row gap-md justify-between items-center">
        <div className="flex items-center gap-sm w-full sm:w-auto">
          <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Filtrar por:</span>
          <select className="rounded-lg border-outline-variant bg-white text-sm py-1 px-3 focus:ring-primary focus:border-primary outline-none border">
            <option>Todas las Categorías</option>
            <option>Electrónica</option>
            <option>Audio</option>
            <option>Móviles</option>
          </select>
        </div>
        <div className="text-sm text-on-surface-variant">
          Mostrando <span className="font-bold text-on-surface">1-{filteredProducts.length}</span> de <span className="font-bold text-on-surface">{products.length}</span> productos
        </div>
      </div>

      {/* Main Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-outline-variant">
              <th className="px-lg py-md text-xs font-bold text-on-surface-variant uppercase tracking-wider">Nombre del Producto</th>
              <th className="px-lg py-md text-xs font-bold text-on-surface-variant uppercase tracking-wider">Categoría</th>
              <th className="px-lg py-md text-xs font-bold text-on-surface-variant uppercase tracking-wider text-right">Precio</th>
              <th className="px-lg py-md text-xs font-bold text-on-surface-variant uppercase tracking-wider text-center">Stock</th>
              <th className="px-lg py-md text-xs font-bold text-on-surface-variant uppercase tracking-wider text-center">Estado</th>
              <th className="px-lg py-md text-xs font-bold text-on-surface-variant uppercase tracking-wider text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {filteredProducts.map((product) => {
              const status = getStockStatus(product.stock, product.minStock);
              return (
                <tr key={product.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-lg py-md">
                    <div className="flex items-center gap-md">
                      <div className="w-10 h-10 rounded bg-surface-container flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary">
                          {product.category === 'Electrónica' ? 'laptop_mac' : 
                           product.category === 'Audio' ? 'headphones' : 
                           product.category === 'Móviles' ? 'smartphone' : 'package_2'}
                        </span>
                      </div>
                      <div>
                        <p className="font-bold text-on-surface leading-tight">{product.name}</p>
                        <p className="text-xs text-on-surface-variant">{product.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-lg py-md text-on-surface-variant text-sm">{product.category}</td>
                  <td className="px-lg py-md text-right font-medium text-sm">${product.price.toFixed(2)}</td>
                  <td className="px-lg py-md text-center">
                    <span className={`font-bold text-sm ${product.stock <= product.minStock ? 'text-error' : 'text-on-surface'}`}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-lg py-md text-center">
                    <span className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase ${status.class}`}>
                      {status.label}
                    </span>
                  </td>
                  <td className="px-lg py-md text-right">
                    <div className="flex justify-end gap-1">
                      <button className="p-2 text-primary hover:bg-primary-container/10 rounded-lg transition-colors">
                        <span className="material-symbols-outlined text-xl">edit</span>
                      </button>
                      <button className="p-2 text-error hover:bg-error-container/10 rounded-lg transition-colors">
                        <span className="material-symbols-outlined text-xl">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination Placeholder */}
      <div className="p-md flex items-center justify-between border-t border-outline-variant bg-gray-50/50">
        <button className="flex items-center gap-1 text-sm text-on-surface-variant hover:text-primary transition-colors disabled:opacity-50" disabled>
          <span className="material-symbols-outlined text-sm">chevron_left</span>
          Anterior
        </button>
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 flex items-center justify-center rounded bg-primary text-white text-xs font-bold">1</button>
          <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-surface-container transition-colors text-xs font-bold">2</button>
        </div>
        <button className="flex items-center gap-1 text-sm text-on-surface-variant hover:text-primary transition-colors">
          Siguiente
          <span className="material-symbols-outlined text-sm">chevron_right</span>
        </button>
      </div>
    </div>
  );
}
