import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart2, TrendingUp, Users, Calendar } from 'lucide-react';

const Reports = ({ appData }) => {
  const [weeklySalesData, setWeeklySalesData] = useState([]);
  const [employeeSalesRanking, setEmployeeSalesRanking] = useState([]);

  useEffect(() => {
    if (appData && appData.sales) {
      // Calcular ventas semanales (simulado, agrupa por semana actual)
      const salesByWeek = {};
      appData.sales.forEach(sale => {
        const saleDate = new Date(sale.date);
        const startOfWeek = new Date(saleDate.setDate(saleDate.getDate() - saleDate.getDay())); // Domingo
        const weekKey = startOfWeek.toISOString().slice(0, 10);
        if (!salesByWeek[weekKey]) {
          salesByWeek[weekKey] = 0;
        }
        salesByWeek[weekKey] += parseFloat(sale.amount);
      });
      setWeeklySalesData(Object.entries(salesByWeek).map(([week, total]) => ({ week, total: total.toFixed(2) })));

      // Calcular ranking de ventas por empleado
      const employeeSales = appData.reports.employeeSales || {};
      const sortedEmployees = Object.entries(employeeSales)
        .sort(([, amountA], [, amountB]) => amountB - amountA)
        .map(([employee, amount]) => ({ employee, amount: amount.toFixed(2) }));
      setEmployeeSalesRanking(sortedEmployees);
    }
  }, [appData]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-4xl font-extrabold text-gray-900 mb-8 flex items-center gap-3">
        <BarChart2 className="w-10 h-10 text-blue-600" />
        Reportes y Análisis
      </h1>

      {/* Reporte de Ventas Semanales */}
      <motion.div
        className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-8 shadow-lg mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <Calendar size={24} /> Ventas Semanales
        </h2>
        {weeklySalesData.length === 0 ? (
          <p className="text-gray-600">No hay datos de ventas para generar reportes semanales. ¡A vender más!</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Semana (Inicio)
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total Vendido
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {weeklySalesData.map((data, index) => (
                  <motion.tr
                    key={data.week}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {data.week}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      ${data.total}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>

      {/* Ranking de Ventas por Empleado */}
      <motion.div
        className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-8 shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <Users size={24} /> Ranking de Ventas por Empleado
        </h2>
        {employeeSalesRanking.length === 0 ? (
          <p className="text-gray-600">Aún no hay ventas registradas por empleados. ¡Motívalos!</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Posición
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Empleado
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total Vendido
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {employeeSalesRanking.map((data, index) => (
                  <motion.tr
                    key={data.employee}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {index + 1}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {data.employee}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      ${data.amount}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default Reports;