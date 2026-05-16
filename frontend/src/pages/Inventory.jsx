import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Inventory = ({ role }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {
    axios.get('http://localhost:3001/api/products')
      .then(res => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  };

  if (loading) return <div className="flex justify-center items-center h-full"><span className="animate-spin material-symbols-outlined text-4xl text-primary">sync</span></div>;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-on-surface mb-1">Control de Inventario</h1>
          <p className="text-on-surface-variant">
            {role === 'admin' 
              ? 'Gestiona y supervisa tus productos en tiempo real.' 
              : 'Consulta la disponibilidad de productos en stock.'}
          </p>
        </div>
        {role === 'admin' && (
          <button className="flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-bold hover:bg-surface-tint active:scale-95 transition-all shadow-sm">
            <span className="material-symbols-outlined text-lg">add</span>
            Añadir Nuevo Producto
          </button>
        )}
      </header>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-outline-variant shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="material-symbols-outlined text-primary p-2 bg-primary-fixed rounded-lg">package_2</span>
            <span className="text-secondary font-bold text-[10px] bg-secondary-container/30 px-2 py-1 rounded-full uppercase">Total</span>
          </div>
          <h3 className="text-on-surface-variant text-[10px] font-bold uppercase tracking-wider mb-1">Total Productos</h3>
          <p className="text-2xl font-bold text-on-surface">{products.length}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-outline-variant shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="material-symbols-outlined text-error p-2 bg-error-container rounded-lg">warning</span>
            <span className="text-error font-bold text-[10px] bg-error-container/30 px-2 py-1 rounded-full uppercase">Alerta</span>
          </div>
          <h3 className="text-on-surface-variant text-[10px] font-bold uppercase tracking-wider mb-1">Stock Bajo</h3>
          <p className="text-2xl font-bold text-on-surface">{products.filter(p => p.stock <= p.minStock).length}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-outline-variant shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="material-symbols-outlined text-secondary p-2 bg-secondary-fixed-dim rounded-lg">payments</span>
            <span className="text-secondary font-bold text-[10px] bg-secondary-container/30 px-2 py-1 rounded-full uppercase">Valor</span>
          </div>
          <h3 className="text-on-surface-variant text-[10px] font-bold uppercase tracking-wider mb-1">Valor Inventario</h3>
          <p className="text-2xl font-bold text-on-surface">
            ${products.reduce((acc, p) => acc + (p.price * p.stock), 0).toLocaleString()}
          </p>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white border border-outline-variant rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-outline-variant flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-[10px] font-bold text-on-surface-variant uppercase">Filtrar por:</span>
            <select className="rounded-lg border-outline-variant bg-white text-sm focus:ring-primary focus:border-primary px-3 py-1.5 outline-none border">
              <option>Todas las Categorías</option>
              <option>Electrónica</option>
              <option>Audio</option>
              <option>Móviles</option>
            </select>
          </div>
          <div className="text-sm text-on-surface-variant">
            Mostrando <span className="font-bold text-on-surface">1-{products.length}</span> de <span className="font-bold text-on-surface">{products.length}</span> productos
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-outline-variant">
                <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Nombre del Producto</th>
                <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Categoría</th>
                <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider text-right">Precio</th>
                <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider text-center">Stock</th>
                <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider text-center">Estado</th>
                <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {products.map(product => (
                <tr key={product.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded bg-surface-container flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary">inventory_2</span>
                      </div>
                      <div>
                        <p className="font-bold text-on-surface">{product.name}</p>
                        <p className="text-[10px] text-on-surface-variant font-bold uppercase">ID: {product.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-on-surface-variant">{product.category}</td>
                  <td className="px-6 py-4 text-right font-semibold">${product.price.toFixed(2)}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`font-bold ${product.stock <= product.minStock ? 'text-error' : 'text-on-surface'}`}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                      product.stock <= 0 
                        ? 'bg-gray-200 text-gray-500' 
                        : product.stock <= product.minStock 
                        ? 'bg-error-container/30 text-error' 
                        : 'bg-secondary-container/30 text-secondary'
                    }`}>
                      {product.stock <= 0 ? 'Agotado' : product.stock <= product.minStock ? 'Stock Bajo' : 'Disponible'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-1">
                      {role === 'admin' ? (
                        <>
                          <button className="p-2 text-primary hover:bg-primary-container/10 rounded-lg transition-colors">
                            <span className="material-symbols-outlined text-lg">edit</span>
                          </button>
                          <button className="p-2 text-error hover:bg-error-container/10 rounded-lg transition-colors">
                            <span className="material-symbols-outlined text-lg">delete</span>
                          </button>
                        </>
                      ) : (
                        <button className="p-2 text-blue-400 hover:bg-blue-50 rounded-lg transition-colors">
                          <span className="material-symbols-outlined text-lg">visibility</span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Inventory;
