import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:3001/api/dashboard/stats')
      .then(res => {
        setStats(res.data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  if (loading) return <div className="flex justify-center items-center h-full"><span className="animate-spin material-symbols-outlined text-4xl text-primary">sync</span></div>;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-on-surface">Panel de Control</h1>
          <p className="text-on-surface-variant">Bienvenido de nuevo, revisa el estado de tu negocio hoy.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-outline-variant text-primary px-6 py-2.5 rounded-lg hover:bg-surface-container-low transition-all font-semibold active:scale-95">
            <span className="material-symbols-outlined text-lg">add_box</span>
            Agregar Producto
          </button>
          <button className="flex items-center gap-2 bg-primary text-on-primary px-6 py-2.5 rounded-lg hover:opacity-90 transition-all font-semibold active:scale-95 shadow-md">
            <span className="material-symbols-outlined text-lg">point_of_sale</span>
            Nueva Venta
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Sales Summary Metric */}
        <div className="md:col-span-4 bg-white rounded-xl border border-outline-variant p-6 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <span className="p-3 bg-blue-50 text-primary rounded-lg">
              <span className="material-symbols-outlined">payments</span>
            </span>
            <div className="flex items-center gap-1 text-secondary text-xs font-bold bg-secondary-container/20 px-2 py-1 rounded-full">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>trending_up</span>
              +12.5%
            </div>
          </div>
          <h3 className="text-xs text-on-surface-variant uppercase tracking-wider font-bold">Ventas del Día</h3>
          <div className="mt-1">
            <span className="text-3xl font-bold text-on-surface">${stats.totalSalesToday.toFixed(2)}</span>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-sm text-on-surface-variant">{stats.transactionsToday} transacciones realizadas</p>
          </div>
        </div>

        {/* Weekly Chart Placeholder */}
        <div className="md:col-span-8 bg-white rounded-xl border border-outline-variant p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-on-surface">Ventas Semanales</h3>
            <select className="text-sm border-none bg-surface-container-low rounded-lg py-1 px-4 outline-none">
              <option>Últimos 7 días</option>
              <option>Último mes</option>
            </select>
          </div>
          <div className="h-32 flex items-end justify-between gap-2 px-2">
            {[40, 65, 50, 85, 45, 70, 60].map((h, i) => (
              <div 
                key={i} 
                style={{ height: `${h}%` }} 
                className={`w-full rounded-t-lg transition-all relative group ${i === 3 ? 'bg-primary' : 'bg-surface-container-high hover:bg-primary/40'}`}
              >
                {i === 3 && <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-inverse-surface text-inverse-on-surface text-[10px] py-1 px-2 rounded">Hoy</div>}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 px-2 text-[10px] font-bold text-on-surface-variant">
            {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(day => <span key={day}>{day}</span>)}
          </div>
        </div>

        {/* Low Stock Alarms */}
        <div className="md:col-span-7 bg-white rounded-xl border border-outline-variant shadow-sm overflow-hidden">
          <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-gray-50/50">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-error" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
              <h3 className="text-lg font-semibold text-on-surface">Alertas de Stock Bajo</h3>
            </div>
            <button className="text-primary text-sm font-bold hover:underline">Ver Inventario</button>
          </div>
          <div className="divide-y divide-outline-variant">
            {stats.lowStockAlerts.map(product => (
              <div key={product.id} className="p-4 flex items-center justify-between hover:bg-surface-container-lowest transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded bg-surface-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-surface-variant">inventory_2</span>
                  </div>
                  <div>
                    <p className="font-semibold text-on-surface">{product.name}</p>
                    <p className="text-xs text-on-surface-variant">SKU: {product.sku}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-error font-bold">{product.stock} unidades</p>
                  <p className="text-[10px] text-on-surface-variant uppercase font-bold">Mín: {product.minStock}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions Card */}
        <div className="md:col-span-5 flex flex-col gap-6">
          <div className="bg-primary-container text-on-primary-container p-6 rounded-xl shadow-sm relative overflow-hidden group flex-1">
            <div className="relative z-10 h-full flex flex-col">
              <h3 className="text-xl font-bold mb-1">Acciones Rápidas</h3>
              <p className="text-sm mb-6 opacity-80">Optimiza tu tiempo gestionando las tareas más comunes.</p>
              <div className="grid grid-cols-2 gap-3 mt-auto">
                {[
                  { name: 'Cobrar', icon: 'add_shopping_cart' },
                  { name: 'Escanear', icon: 'barcode_scanner' },
                  { name: 'Ver Tickets', icon: 'receipt_long' },
                  { name: 'Cliente', icon: 'group_add' },
                ].map(action => (
                  <button key={action.name} className="flex flex-col items-center justify-center p-4 bg-white/10 hover:bg-white/20 rounded-xl transition-all border border-white/10 active:scale-95">
                    <span className="material-symbols-outlined text-2xl mb-1">{action.icon}</span>
                    <span className="text-xs font-bold">{action.name}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="absolute top-0 right-0 p-6 opacity-10 scale-150">
              <span className="material-symbols-outlined text-[100px]">bolt</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
