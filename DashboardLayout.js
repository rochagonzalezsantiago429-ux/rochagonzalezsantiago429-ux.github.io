import React from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Home, Users, DollarSign, Package, Settings, LogOut, ShoppingBag, BarChart2 } from 'lucide-react'; // Importar BarChart2

const navItems = [
  { name: 'Inicio', icon: Home, path: '/dashboard' },
  { name: 'Ventas', icon: DollarSign, path: '/dashboard/ventas' },
  { name: 'Inventario', icon: Package, path: '/dashboard/inventario' },
  { name: 'Empleados', icon: Users, path: '/dashboard/empleados' },
  { name: 'Reportes', icon: BarChart2, path: '/dashboard/reportes' }, // Nueva entrada
  { name: 'Configuración', icon: Settings, path: '/dashboard/configuracion' },
];

const DashboardLayout = ({ children, onLogout }) => {
  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Sidebar */}
      <motion.aside
        className="w-64 bg-white/90 backdrop-blur-xl border-r border-gray-200/50 p-6 shadow-lg flex flex-col"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-10">
          <motion.div
            className="p-2 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-lg"
            whileHover={{ rotate: 10 }}
          >
            <ShoppingBag className="w-6 h-6 text-white" />
          </motion.div>
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-800 to-indigo-900">
            Ventora
          </h2>
        </div>

        <nav className="flex-1">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                    location.pathname === item.path
                      ? 'bg-blue-100 text-blue-700 shadow-md'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-blue-600'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <motion.button
          onClick={onLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-red-600 bg-red-50 hover:bg-red-100 transition-all duration-200 mt-8"
          whileHover={{ x: 5 }}
        >
          <LogOut className="w-5 h-5" />
          Cerrar Sesión
        </motion.button>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;