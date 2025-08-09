import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, DollarSign, Package, BarChart2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom'; // Importar useNavigate

const DashboardHome = ({ appData }) => {
  const navigate = useNavigate(); // Inicializar useNavigate
  const [totalSalesAmount, setTotalSalesAmount] = useState(0);
  const [totalProductsSold, setTotalProductsSold] = useState(0);
  const [totalEmployees, setTotalEmployees] = useState(0);
  const [topSeller, setTopSeller] = useState({ name: 'N/A', sales: 0 });

  useEffect(() => {
    if (appData) {
      // Calcular ventas totales
      const salesSum = appData.sales.reduce((sum, sale) => sum + parseFloat(sale.amount), 0);
      setTotalSalesAmount(salesSum);

      // Calcular productos vendidos (asumiendo 1 producto por venta para simplicidad)
      setTotalProductsSold(appData.sales.length);

      // Contar empleados
      setTotalEmployees(appData.employees.length);

      // Determinar el mejor vendedor
      const employeeSales = appData.reports.employeeSales || {};
      let currentTopSeller = { name: 'N/A', sales: 0 };
      for (const employeeName in employeeSales) {
        if (employeeSales[employeeName] > currentTopSeller.sales) {
          currentTopSeller = { name: employeeName, sales: employeeSales[employeeName] };
        }
      }
      setTopSeller(currentTopSeller);
    }
  }, [appData]);

  const stats = [
    { name: 'Ventas Totales', value: `$${totalSalesAmount.toFixed(2)}`, icon: DollarSign, color: 'from-green-500 to-emerald-600' },
    { name: 'Productos Vendidos', value: totalProductsSold, icon: Package, color: 'from-blue-500 to-indigo-600' },
    { name: 'Empleados Activos', value: totalEmployees, icon: Users, color: 'from-purple-500 to-pink-600' },
    { name: 'Mejor Vendedor', value: `${topSeller.name} ($${topSeller.sales.toFixed(2)})`, icon: TrendingUp, color: 'from-amber-500 to-orange-600' },
  ];

  const handleViewReports = () => {
    navigate('/dashboard/reportes'); // Navegar a la ruta de reportes
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-4xl font-extrabold text-gray-900 mb-8">
        ¡Bienvenido de nuevo, Jefe!
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg flex flex-col items-start"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.03, boxShadow: "0 15px 30px rgba(0, 0, 0, 0.1)" }}
          >
            <div className={`p-3 rounded-xl text-white mb-4 bg-gradient-to-br ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <p className="text-gray-600 font-medium text-sm">{stat.name}</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-10 bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-8 shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <BarChart2 className="w-6 h-6 text-blue-600" /> Resumen de Actividad Reciente
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Aquí se mostrarían gráficos y tablas con datos más detallados de tus ventas, inventario y rendimiento de empleados.
          Por ejemplo, un gráfico de ventas diarias, productos con bajo stock, o la productividad de tu equipo.
          Todo lo que necesitas para tomar decisiones informadas y hacer crecer tu negocio.
        </p>
        <motion.button
          onClick={handleViewReports} // Asignar la función al botón
          className="mt-6 bg-blue-600 text-white py-3 px-6 rounded-xl font-semibold shadow-md hover:bg-blue-700 transition-all duration-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Ver Reportes Completos
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default DashboardHome;