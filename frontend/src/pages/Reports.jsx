import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Reports = () => {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:3001/api/sales')
      .then(res => {
        setSales(res.data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  if (loading) return <div className="flex justify-center items-center h-full"><span className="animate-spin material-symbols-outlined text-4xl text-primary">sync</span></div>;

  const totalEarnings = sales.reduce((acc, s) => acc + s.total, 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-on-surface">Reportes de Ganancias</h1>
          <p className="text-on-surface-variant">Análisis detallado del rendimiento financiero de tu negocio.</p>
        </div>
        <div className="flex items-center gap-2 bg-surface-container-low p-1 rounded-xl border border-outline-variant">
          <button className="px-4 py-2 bg-white shadow-sm text-primary font-bold rounded-lg transition-all text-xs">Historial</button>
          <button className="px-4 py-2 text-on-surface-variant font-bold rounded-lg hover:bg-surface-container transition-all text-xs">Mensual</button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1 bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between">
          <div>
            <p className="text-[10px] font-bold text-on-surface-variant uppercase mb-2">Ventas Totales</p>
            <h2 className="text-2xl font-bold text-on-surface">${totalEarnings.toFixed(2)}</h2>
          </div>
          <div className="flex items-center text-secondary mt-4">
            <span className="material-symbols-outlined text-sm mr-1">trending_up</span>
            <span className="text-[10px] font-bold">+12.4% vs mes anterior</span>
          </div>
        </div>
        
        <div className="md:col-span-1 bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between">
          <div>
            <p className="text-[10px] font-bold text-on-surface-variant uppercase mb-2">Transacciones</p>
            <h2 className="text-2xl font-bold text-on-surface">{sales.length}</h2>
          </div>
          <div className="flex items-center text-secondary mt-4">
            <span className="material-symbols-outlined text-sm mr-1">check_circle</span>
            <span className="text-[10px] font-bold">Activo</span>
          </div>
        </div>

        <div className="md:col-span-2 bg-white p-6 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden flex flex-col min-h-[150px]">
          <h3 className="text-lg font-bold text-on-surface mb-2">Resumen</h3>
          <p className="text-sm text-on-surface-variant">Visualiza el crecimiento de tu negocio a través de las ventas registradas.</p>
          <div className="mt-auto h-8 flex gap-1 items-end">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="flex-1 bg-surface-container-highest rounded-t-sm h-[40%] hover:bg-primary transition-all"></div>
            ))}
          </div>
        </div>
      </div>

      <section className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
          <h3 className="text-lg font-bold text-on-surface">Historial de Ventas</h3>
          <button className="flex items-center gap-1 text-primary font-bold px-3 py-2 rounded-lg hover:bg-surface-container transition-all text-xs">
            <span className="material-symbols-outlined text-sm">download</span>
            Exportar
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-[10px] font-bold text-on-surface-variant uppercase">Fecha</th>
                <th className="px-6 py-3 text-[10px] font-bold text-on-surface-variant uppercase">ID Venta</th>
                <th className="px-6 py-3 text-[10px] font-bold text-on-surface-variant uppercase">Productos</th>
                <th className="px-6 py-3 text-[10px] font-bold text-on-surface-variant uppercase text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sales.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-6 py-10 text-center text-on-surface-variant">No hay ventas registradas</td>
                </tr>
              ) : (
                sales.map(sale => (
                  <tr key={sale.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm text-on-surface">
                      {new Date(sale.date).toLocaleString('es-ES')}
                    </td>
                    <td className="px-6 py-4 text-sm font-mono text-on-surface-variant">#SALE-{sale.id}</td>
                    <td className="px-6 py-4 text-sm text-on-surface">
                      {sale.items.length} ítem(s)
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-secondary">${sale.total.toFixed(2)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default Reports;
