import React, { useState, useEffect } from 'react';
import { api, type Product } from '../../lib/api';

export default function POSInterface() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await api.getProducts();
      setProducts(data);
    } catch {
      // Mock data
      setProducts([
        { id: 1, name: 'Cámara Digital Alpha X500', sku: 'CAM-500-BK', category: 'Cámaras', price: 1200, stock: 10, minStock: 2 },
        { id: 2, name: 'Trípode Profesional ProGrip', sku: 'TRI-PRO-SL', category: 'Accesorios', price: 85, stock: 15, minStock: 5 },
        { id: 3, name: 'Memoria SD 128GB Ultra', sku: 'MEM-128-SD', category: 'Accesorios', price: 45, stock: 50, minStock: 10 },
      ]);
    }
  };

  const addToCart = (product: Product) => {
    const existing = cart.find(item => item.productId === product.id);
    if (existing) {
      setCart(cart.map(item => 
        item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { productId: product.id, name: product.name, price: product.price, sku: product.sku, quantity: 1 }]);
    }
  };

  const removeFromCart = (id: number) => {
    setCart(cart.filter(item => item.productId !== id));
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(cart.map(item => {
      if (item.productId === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.16;
  const total = subtotal + tax;

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    try {
      await api.createSale({ items: cart, total, tax });
      alert("Venta realizada con éxito!");
      setCart([]);
    } catch (error) {
      alert("Error al procesar la venta");
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
      {/* Left Column: Selected Products */}
      <section className="lg:col-span-7 flex flex-col gap-md">
        <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant overflow-hidden flex flex-col min-h-[500px]">
          <div className="p-md bg-surface-container border-b border-outline-variant flex justify-between items-center">
            <h3 className="text-xl font-bold text-on-surface">Venta Actual</h3>
            <span className="bg-primary text-white text-xs font-bold px-2.5 py-1 rounded-full uppercase">
              {cart.length} ÍTEMS
            </span>
          </div>
          <div className="flex-1 overflow-y-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-outline-variant">
                <tr>
                  <th className="px-md py-3 text-xs font-bold text-on-surface-variant uppercase">Producto</th>
                  <th className="px-md py-3 text-xs font-bold text-on-surface-variant uppercase text-center">Cant.</th>
                  <th className="px-md py-3 text-xs font-bold text-on-surface-variant uppercase text-right">Precio</th>
                  <th className="px-md py-3 text-xs font-bold text-on-surface-variant uppercase text-right">Subtotal</th>
                  <th className="px-md py-3 w-10"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {cart.map((item) => (
                  <tr key={item.productId} className="hover:bg-surface-container-low transition-colors">
                    <td className="px-md py-md">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded bg-gray-100 flex items-center justify-center">
                          <span className="material-symbols-outlined text-gray-400">inventory</span>
                        </div>
                        <div>
                          <p className="text-sm text-on-surface font-bold leading-tight">{item.name}</p>
                          <p className="text-[10px] text-on-surface-variant uppercase font-bold">{item.sku}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-md py-md">
                      <div className="flex items-center justify-center gap-2">
                        <button 
                          onClick={() => updateQuantity(item.productId, -1)}
                          className="w-8 h-8 rounded border border-outline-variant text-on-surface hover:bg-gray-50 active:scale-95 transition-all font-bold"
                        >-</button>
                        <span className="w-6 text-center font-bold text-sm">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.productId, 1)}
                          className="w-8 h-8 rounded border border-outline-variant text-on-surface hover:bg-gray-50 active:scale-95 transition-all font-bold"
                        >+</button>
                      </div>
                    </td>
                    <td className="px-md py-md text-right text-sm">${item.price.toFixed(2)}</td>
                    <td className="px-md py-md text-right text-sm font-bold text-primary">${(item.price * item.quantity).toFixed(2)}</td>
                    <td className="px-md py-md text-right">
                      <button 
                        onClick={() => removeFromCart(item.productId)}
                        className="text-error hover:bg-error-container/20 p-1.5 rounded transition-colors"
                      >
                        <span className="material-symbols-outlined text-sm">delete</span>
                      </button>
                    </td>
                  </tr>
                ))}
                {cart.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-20 text-center text-on-surface-variant font-medium opacity-50">
                       El carrito está vacío
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="p-lg bg-gray-50 border-t border-outline-variant">
            <div className="flex justify-between mb-2">
              <span className="text-on-surface-variant text-sm font-medium">Subtotal</span>
              <span className="text-on-surface font-bold text-sm">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-4">
              <span className="text-on-surface-variant text-sm font-medium">Impuestos (16%)</span>
              <span className="text-on-surface font-bold text-sm">${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center border-t border-outline-variant pt-4">
              <span className="text-on-surface font-bold">TOTAL</span>
              <span className="text-primary text-3xl font-black">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Right Column: Product Search & Action */}
      <section className="lg:col-span-5 flex flex-col gap-lg">
        <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant p-lg">
          <h3 className="text-xl font-bold text-on-surface mb-md">Buscador de Productos</h3>
          <div className="relative mb-lg">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline">search</span>
            <input 
              type="text" 
              placeholder="Escanea o escribe nombre..." 
              className="w-full pl-10 pr-4 py-3 bg-surface-container-low border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="space-y-3">
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">RESULTADOS</p>
            {products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase())).map(product => (
              <div 
                key={product.id}
                onClick={() => addToCart(product)}
                className="p-3 bg-white border border-outline-variant rounded-xl flex items-center justify-between hover:border-primary cursor-pointer transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center text-outline">
                    <span className="material-symbols-outlined">image</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-on-surface leading-tight">{product.name}</p>
                    <p className="text-[10px] text-on-surface-variant font-bold uppercase">Stock: {product.stock}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-on-surface">${product.price.toFixed(2)}</span>
                  <div className="bg-secondary-container text-on-secondary-container w-8 h-8 rounded-full flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-sm">add</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface-container-highest rounded-xl border-2 border-primary-container p-lg flex flex-col gap-lg shadow-md">
          <div className="flex items-center gap-4">
            <div className="bg-primary-container p-3 rounded-full text-white">
              <span className="material-symbols-outlined text-3xl">payments</span>
            </div>
            <div>
              <p className="text-[10px] font-bold text-primary uppercase tracking-widest">MÉTODO DE PAGO</p>
              <p className="text-xl font-bold text-on-surface">Efectivo / Tarjeta</p>
            </div>
          </div>
          <div className="space-y-4">
            <button 
              onClick={handleCheckout}
              disabled={cart.length === 0}
              className="w-full bg-primary text-white py-5 rounded-xl font-bold text-lg shadow-lg hover:bg-opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-2xl">print</span>
              <span>Finalizar e Imprimir</span>
            </button>
            <div className="flex gap-3">
              <button className="flex-1 border border-outline text-on-surface py-3 rounded-lg font-bold text-sm hover:bg-surface-container transition-colors flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-sm">save</span>
                <span>Borrador</span>
              </button>
              <button 
                onClick={() => setCart([])}
                className="flex-1 border border-error text-error py-3 rounded-lg font-bold text-sm hover:bg-error-container transition-colors flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-sm">cancel</span>
                <span>Cancelar</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
