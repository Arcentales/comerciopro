import React, { useState, useEffect } from 'react';
import axios from 'axios';

const POS = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:3001/api/products')
      .then(res => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.sku.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (product) => {
    if (product.stock <= 0) return alert('Producto sin stock');
    
    const existing = cart.find(item => item.productId === product.id);
    if (existing) {
      if (existing.quantity >= product.stock) return alert('No hay más stock disponible');
      setCart(cart.map(item => 
        item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { productId: product.id, name: product.name, sku: product.sku, price: product.price, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.productId !== productId));
  };

  const updateQuantity = (productId, delta) => {
    const product = products.find(p => p.id === productId);
    setCart(cart.map(item => {
      if (item.productId === productId) {
        const newQty = item.quantity + delta;
        if (newQty <= 0) return item;
        if (newQty > product.stock) return item;
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.16;
  const total = subtotal + tax;

  const handleFinalize = () => {
    if (cart.length === 0) return;
    
    axios.post('http://localhost:3001/api/sales', { items: cart, total, tax })
      .then(() => {
        alert('Venta realizada con éxito');
        setCart([]);
        // Refresh products to show updated stock
        axios.get('http://localhost:3001/api/products').then(res => setProducts(res.data));
      })
      .catch(err => console.error(err));
  };

  if (loading) return <div className="flex justify-center items-center h-full"><span className="animate-spin material-symbols-outlined text-4xl text-primary">sync</span></div>;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-on-surface">Punto de Venta</h1>
          <p className="text-on-surface-variant">Registra una nueva venta de forma rápida.</p>
        </div>
        <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow-sm border border-outline-variant">
          <span className="material-symbols-outlined text-secondary">calendar_today</span>
          <span className="text-[10px] font-bold text-on-surface uppercase">
            {new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'long', year: 'numeric' })}
          </span>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Cart */}
        <section className="lg:col-span-7 flex flex-col gap-4">
          <div className="bg-white rounded-xl shadow-sm border border-outline-variant overflow-hidden flex flex-col min-h-[500px]">
            <div className="p-4 bg-surface-container border-b border-outline-variant flex justify-between items-center">
              <h3 className="text-lg font-semibold text-on-surface">Venta Actual</h3>
              <span className="bg-primary text-on-primary text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                {cart.length} ÍTEMS
              </span>
            </div>
            <div className="flex-1 overflow-y-auto max-h-[400px]">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-outline-variant">
                  <tr>
                    <th className="px-4 py-3 text-[10px] font-bold text-on-surface-variant uppercase">PRODUCTO</th>
                    <th className="px-4 py-3 text-[10px] font-bold text-on-surface-variant text-center uppercase">CANT.</th>
                    <th className="px-4 py-3 text-[10px] font-bold text-on-surface-variant text-right uppercase">PRECIO</th>
                    <th className="px-4 py-3 text-[10px] font-bold text-on-surface-variant text-right uppercase">SUBTOTAL</th>
                    <th className="px-4 py-3 w-10"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {cart.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="px-4 py-10 text-center text-on-surface-variant italic">El carrito está vacío</td>
                    </tr>
                  ) : (
                    cart.map(item => (
                      <tr key={item.productId} className="hover:bg-surface-container-low transition-colors">
                        <td className="px-4 py-4">
                          <p className="font-semibold text-on-surface text-sm">{item.name}</p>
                          <p className="text-[10px] text-on-surface-variant font-bold uppercase">SKU: {item.sku}</p>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center justify-center gap-2">
                            <button 
                              onClick={() => updateQuantity(item.productId, -1)}
                              className="w-8 h-8 rounded border border-outline text-on-surface hover:bg-gray-50 active:scale-95 transition-all"
                            >-</button>
                            <span className="w-6 text-center font-bold text-sm">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.productId, 1)}
                              className="w-8 h-8 rounded border border-outline text-on-surface hover:bg-gray-50 active:scale-95 transition-all"
                            >+</button>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-right text-sm">${item.price.toFixed(2)}</td>
                        <td className="px-4 py-4 text-right text-sm font-bold text-primary">${(item.price * item.quantity).toFixed(2)}</td>
                        <td className="px-4 py-4 text-right">
                          <button 
                            onClick={() => removeFromCart(item.productId)}
                            className="text-error hover:bg-error-container/20 p-1.5 rounded transition-colors"
                          >
                            <span className="material-symbols-outlined text-sm">delete</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <div className="p-6 bg-gray-50 border-t border-outline-variant">
              <div className="flex justify-between mb-2">
                <span className="text-on-surface-variant text-sm">Subtotal</span>
                <span className="text-on-surface font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-4">
                <span className="text-on-surface-variant text-sm">Impuestos (16%)</span>
                <span className="text-on-surface font-semibold">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center border-t border-outline-variant pt-4">
                <span className="text-on-surface text-xl font-bold">TOTAL</span>
                <span className="text-primary text-3xl font-black">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Right Column: Search & Actions */}
        <section className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-outline-variant p-6">
            <h3 className="text-lg font-bold text-on-surface mb-4">Buscador de Productos</h3>
            <div className="relative mb-6">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline">search</span>
              <input 
                className="w-full pl-10 pr-4 py-3 bg-surface-container-low border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none text-sm" 
                placeholder="Escribe nombre o SKU..." 
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="space-y-3 max-h-[300px] overflow-y-auto">
              <p className="text-[10px] font-bold text-on-surface-variant uppercase">RESULTADOS</p>
              {filteredProducts.map(product => (
                <div 
                  key={product.id} 
                  onClick={() => addToCart(product)}
                  className="p-3 bg-white border border-outline-variant rounded-xl flex items-center justify-between hover:border-primary cursor-pointer transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center text-outline">
                      <span className="material-symbols-outlined">inventory_2</span>
                    </div>
                    <div>
                      <p className="font-semibold text-on-surface text-sm">{product.name}</p>
                      <p className={`text-[10px] font-bold uppercase ${product.stock <= 0 ? 'text-error' : 'text-on-surface-variant'}`}>
                        Stock: {product.stock}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-on-surface text-sm">${product.price.toFixed(2)}</span>
                    <button className="bg-secondary-container text-on-secondary-container w-8 h-8 rounded-full flex items-center justify-center group-hover:bg-secondary group-hover:text-on-secondary transition-colors">
                      <span className="material-symbols-outlined text-sm">add</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface-container-highest rounded-xl border-2 border-primary-container p-6 flex flex-col gap-6 shadow-md">
            <div className="flex items-center gap-4">
              <div className="bg-primary-container p-3 rounded-full">
                <span className="material-symbols-outlined text-on-primary-container text-3xl">payments</span>
              </div>
              <div>
                <p className="text-[10px] font-bold text-primary uppercase tracking-wider">MÉTODO DE PAGO</p>
                <p className="text-lg font-bold text-on-surface">Efectivo / Tarjeta</p>
              </div>
            </div>
            <div className="space-y-4">
              <button 
                onClick={handleFinalize}
                disabled={cart.length === 0}
                className="w-full bg-primary text-on-primary py-5 rounded-xl font-bold text-lg shadow-lg hover:bg-opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="material-symbols-outlined text-2xl">print</span>
                <span>Finalizar Venta</span>
              </button>
              <div className="flex gap-3">
                <button className="flex-1 border border-outline text-on-surface py-3 rounded-lg font-bold hover:bg-surface-container transition-colors flex items-center justify-center gap-2 text-xs">
                  <span className="material-symbols-outlined text-sm">save</span>
                  <span>Guardar Borrador</span>
                </button>
                <button 
                  onClick={() => setCart([])}
                  className="flex-1 border border-error text-error py-3 rounded-lg font-bold hover:bg-error-container transition-colors flex items-center justify-center gap-2 text-xs"
                >
                  <span className="material-symbols-outlined text-sm">cancel</span>
                  <span>Cancelar</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default POS;
