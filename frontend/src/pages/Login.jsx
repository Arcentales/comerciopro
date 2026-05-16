import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = ({ setRole }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Artificial delay for premium feel
    setTimeout(() => {
      if (username === 'admin' && password === '170524') {
        const role = 'admin';
        setRole(role);
        localStorage.setItem('userRole', role);
        navigate('/');
      } else if (username === '62814906' && password === '123456') {
        const role = 'user';
        setRole(role);
        localStorage.setItem('userRole', role);
        navigate('/');
      } else {
        setError('Usuario o contraseña incorrectos. Intente de nuevo.');
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 animate-in fade-in duration-700">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-xl rotate-3">
            <span className="material-symbols-outlined text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>storefront</span>
          </div>
          <h1 className="text-4xl font-black text-blue-900 tracking-tight">ComercioPro</h1>
          <p className="text-on-surface-variant mt-2 text-sm font-medium">Gestión Local e Inventario</p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-2xl border border-outline-variant relative overflow-hidden">
          {/* Subtle background decoration */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/5 rounded-full"></div>
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-secondary/5 rounded-full"></div>

          <h2 className="text-2xl font-bold text-on-surface mb-6">Iniciar Sesión</h2>

          <form onSubmit={handleLogin} className="space-y-5 relative z-10">
            <div>
              <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2">Usuario</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline">person</span>
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none text-on-surface"
                  placeholder="Ingrese su usuario"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2">Contraseña</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline">lock</span>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none text-on-surface"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-error text-xs font-bold bg-error-container/20 p-3 rounded-lg border border-error/20 animate-in shake duration-300">
                <span className="material-symbols-outlined text-sm">error</span>
                {error}
              </div>
            )}

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-on-primary py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-70"
            >
              {loading ? (
                <span className="animate-spin material-symbols-outlined">sync</span>
              ) : (
                <>
                  <span>Ingresar al Sistema</span>
                  <span className="material-symbols-outlined">login</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-outline-variant text-center">
            <p className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">Ayuda y Soporte</p>
            <div className="flex justify-center gap-4 mt-2">
              <button className="text-xs text-primary font-bold hover:underline">¿Olvidó su contraseña?</button>
              <span className="text-outline">|</span>
              <button className="text-xs text-primary font-bold hover:underline">Contactar Soporte</button>
            </div>
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-on-surface-variant/60 font-medium">
          © 2026 ComercioPro - Soluciones Digitales para Negocios
        </p>
      </div>
    </div>
  );
};

export default Login;
