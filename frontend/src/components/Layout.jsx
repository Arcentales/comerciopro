import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Layout = ({ children, role, setRole }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    setRole(null);
    navigate('/login');
  };

  const navItems = [
    { name: 'Panel de Control', icon: 'dashboard', path: '/', roles: ['admin', 'user'] },
    { name: 'Inventario', icon: 'inventory_2', path: '/inventory', roles: ['admin', 'user'] },
    { name: 'Punto de Venta', icon: 'point_of_sale', path: '/pos', roles: ['admin', 'user'] },
    { name: 'Reportes', icon: 'query_stats', path: '/reports', roles: ['admin'] },
  ].filter(item => item.roles.includes(role));

  return (
    <div className="flex min-h-screen bg-background font-inter">
      {/* SideNavBar */}
      <aside className="hidden md:flex flex-col w-64 bg-gray-50 border-r border-gray-200 sticky top-0 h-screen">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>storefront</span>
          </div>
          <div>
            <h2 className="text-lg font-black tracking-tight text-blue-900 leading-tight">Gestión Local</h2>
            <p className={`text-[10px] uppercase tracking-wider font-bold ${role === 'admin' ? 'text-primary' : 'text-secondary'}`}>
              {role === 'admin' ? 'Administrador' : 'Vendedor'}
            </p>
          </div>
        </div>
        <nav className="flex-1 px-3 space-y-1 mt-4">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                location.pathname === item.path
                  ? 'bg-blue-50 text-blue-700 border-r-4 border-blue-700 font-semibold'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span className="text-sm">{item.name}</span>
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-200 mt-auto">
          {role === 'admin' && (
            <button className="flex items-center gap-3 px-4 py-2 w-full text-gray-600 hover:bg-gray-100 rounded-lg transition-all">
              <span className="material-symbols-outlined">settings</span>
              <span className="text-sm">Configuración</span>
            </button>
          )}
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2 w-full text-error hover:bg-error-container/20 rounded-lg transition-all mt-1"
          >
            <span className="material-symbols-outlined">logout</span>
            <span className="text-sm">Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        {/* TopAppBar */}
        <header className="sticky top-0 z-40 flex justify-between items-center px-6 py-3 bg-white border-b border-gray-200 shadow-sm antialiased">
          <div className="flex items-center gap-4">
            <button className="md:hidden p-2 hover:bg-gray-100 rounded-lg">
              <span className="material-symbols-outlined">menu</span>
            </button>
            <span className="text-xl font-bold text-blue-800">ComercioPro</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center bg-surface-container-low px-4 py-2 rounded-full border border-outline-variant">
              <span className="material-symbols-outlined text-outline mr-2 text-lg">search</span>
              <input 
                className="bg-transparent border-none focus:ring-0 text-sm w-64 text-on-surface outline-none" 
                placeholder="Buscar en el sistema..." 
                type="text"
              />
            </div>
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end hidden sm:flex">
                <span className="text-xs font-bold text-on-surface">{role === 'admin' ? 'Admin Principal' : 'Vendedor de Turno'}</span>
                <span className="text-[10px] text-on-surface-variant uppercase">{role === 'admin' ? 'Acceso Total' : 'Operativo'}</span>
              </div>
              <div className="h-9 w-9 rounded-full bg-gray-200 overflow-hidden border border-gray-300">
                <img 
                  alt="User" 
                  className="w-full h-full object-cover" 
                  src={role === 'admin' 
                    ? "https://lh3.googleusercontent.com/aida-public/AB6AXuCX_dxWDDbt7XHDIrqpZCOOm3IicNsgGGBVgcrjkdRRTsJIBJRWUf225LjImWpAYJyr-m1x9AtsVaynhVr5d693Qga1f1TnfyqkWELU7oVXt-l8MVCAWOfe6_414eQax0IJZ3DofKhFC0dtuUqm7fEHYoa0zpTQH_Oo-HcuyAQePfaVw3-zjBpzAABlCZvq9odjr7SV2Y1XmlJAVmjPTgCmEZJ-bOD14DOugFwNty5oaFJrKUjSrFceNIQujzGveqczbPRIJHQ0l2Q3"
                    : "https://lh3.googleusercontent.com/aida-public/AB6AXuCw63lVZVKS4-pyxLJcTIkZFrmywvAy2qIxZgvec2i-L1sDRdYO8WDwdyVkQKvmmmRbrrH2rhNs6cEsH7f8zngDaN4S7UjhYhL2-7Rbu8rURSpwSRNTT6KzlefwnLWCNsU-kH9-ljWQlYTm-jp3tlYi7vFxbcWHbt8beqEsDDMFz1VQdH51_0357GMB2VbPlWFJ8HORk_K6vO1EURG-6Xwq8cO2ClD9s8vJejSTriI9CWlwUgqtDr_MEPJWT0XkYA6E7cXYZYSftD8q"
                  } 
                />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-6 max-w-7xl mx-auto w-full overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Floating Action Button for Mobile */}
      <button className="md:hidden fixed bottom-6 right-6 bg-primary text-white w-14 h-14 rounded-full shadow-xl flex items-center justify-center z-50 active:scale-90 transition-transform">
        <span className="material-symbols-outlined text-2xl">point_of_sale</span>
      </button>
    </div>
  );
};

export default Layout;
