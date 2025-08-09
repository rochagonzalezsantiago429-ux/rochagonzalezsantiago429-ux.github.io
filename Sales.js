import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, PlusCircle, Search, XCircle, Printer, FileText } from 'lucide-react';

const Sales = ({ appData, updateAppData, currentUser }) => {
  const [salesData, setSalesData] = useState(appData.sales || []);
  const [showNewSaleForm, setShowNewSaleForm] = useState(false);
  const [newSale, setNewSale] = useState({ product: '', amount: '', customer: '', employee: '' });
  const [searchTerm, setSearchTerm] = useState('');

  // Sincronizar con appData cuando cambie
  React.useEffect(() => {
    setSalesData(appData.sales || []);
  }, [appData.sales]);

  const handleAddSale = (e) => {
    e.preventDefault();
    if (newSale.product && newSale.amount && newSale.customer && newSale.employee) {
      const newId = salesData.length > 0 ? Math.max(...salesData.map(s => s.id)) + 1 : 1;
      const saleToAdd = {
        id: newId,
        product: newSale.product,
        amount: parseFloat(newSale.amount).toFixed(2),
        date: new Date().toISOString().slice(0, 10),
        time: new Date().toLocaleTimeString(),
        customer: newSale.customer,
        employee: newSale.employee,
      };

      const updatedSales = [...salesData, saleToAdd];
      
      // Actualizar reportes de ventas por empleado
      const updatedEmployeeSales = { ...appData.reports.employeeSales };
      if (!updatedEmployeeSales[saleToAdd.employee]) {
        updatedEmployeeSales[saleToAdd.employee] = 0;
      }
      updatedEmployeeSales[saleToAdd.employee] += parseFloat(saleToAdd.amount);

      updateAppData({
        ...appData,
        sales: updatedSales,
        reports: {
          ...appData.reports,
          employeeSales: updatedEmployeeSales,
        }
      });

      setNewSale({ product: '', amount: '', customer: '', employee: '' });
      setShowNewSaleForm(false);
    }
  };

  const handleDeleteSale = (id) => {
    const updatedSales = salesData.filter(sale => sale.id !== id);
    // En una aplicación real, aquí también se actualizarían los reportes
    updateAppData({ ...appData, sales: updatedSales });
  };

  const handlePrintTicket = (sale) => {
    const ticketContent = `
      --- Ticket de Venta ---
      Venta ID: #${sale.id}
      Producto: ${sale.product}
      Monto: $${sale.amount}
      Cliente: ${sale.customer}
      Vendedor: ${sale.employee}
      Fecha: ${sale.date} ${sale.time}
      -----------------------
      ¡Gracias por tu compra!
    `;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write('<pre>' + ticketContent + '</pre>');
    printWindow.document.close();
    printWindow.print();
  };

  const handleGenerateInvoice = (sale) => {
    alert(`Generando factura para la venta #${sale.id}:\nProducto: ${sale.product}\nMonto: $${sale.amount}\nCliente: ${sale.customer}\nVendedor: ${sale.employee}\nFecha: ${sale.date} ${sale.time}\n\n¡Factura generada con éxito! (Simulado)`);
    // Aquí iría la lógica real para generar una factura PDF o similar
  };

  const filteredSales = salesData.filter(sale =>
    sale.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sale.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sale.employee.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-4xl font-extrabold text-gray-900 mb-8 flex items-center gap-3">
        <DollarSign className="w-10 h-10 text-blue-600" />
        Gestión de Ventas
      </h1>

      <div className="flex justify-between items-center mb-6">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Buscar ventas por producto, cliente o vendedor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-gray-900"
          />
        </div>
        <motion.button
          onClick={() => setShowNewSaleForm(true)}
          className="bg-blue-600 text-white py-3 px-6 rounded-xl font-semibold shadow-md hover:bg-blue-700 transition-all duration-300 flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <PlusCircle size={20} />
          Nueva Venta
        </motion.button>
      </div>

      {showNewSaleForm && (
        <motion.div
          className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg mb-6"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Registrar Nueva Venta</h2>
          <form onSubmit={handleAddSale} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="product" className="block text-sm font-medium text-gray-700 mb-1">Producto</label>
              <input
                type="text"
                id="product"
                value={newSale.product}
                onChange={(e) => setNewSale({ ...newSale, product: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Nombre del producto"
                required
              />
            </div>
            <div>
              <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">Monto</label>
              <input
                type="number"
                id="amount"
                value={newSale.amount}
                onChange={(e) => setNewSale({ ...newSale, amount: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Monto de la venta"
                step="0.01"
                required
              />
            </div>
            <div>
              <label htmlFor="customer" className="block text-sm font-medium text-gray-700 mb-1">Cliente</label>
              <input
                type="text"
                id="customer"
                value={newSale.customer}
                onChange={(e) => setNewSale({ ...newSale, customer: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Nombre del cliente"
                required
              />
            </div>
            <div>
              <label htmlFor="employee" className="block text-sm font-medium text-gray-700 mb-1">Vendedor</label>
              <select
                id="employee"
                value={newSale.employee}
                onChange={(e) => setNewSale({ ...newSale, employee: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 bg-white"
                required
              >
                <option value="">Selecciona un vendedor</option>
                {appData.employees.map(emp => (
                  <option key={emp.id} value={emp.name}>{emp.name}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2 flex justify-end gap-3">
              <motion.button
                type="button"
                onClick={() => setShowNewSaleForm(false)}
                className="bg-gray-200 text-gray-700 py-2 px-4 rounded-xl font-semibold hover:bg-gray-300 transition-all duration-200 flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <XCircle size={20} />
                Cancelar
              </motion.button>
              <motion.button
                type="submit"
                className="bg-green-600 text-white py-2 px-4 rounded-xl font-semibold hover:bg-green-700 transition-all duration-200 flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <PlusCircle size={20} />
                Agregar Venta
              </motion.button>
            </div>
          </form>
        </motion.div>
      )}

      <motion.div
        className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {filteredSales.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            <p className="text-lg font-medium">No se encontraron ventas que coincidan con tu búsqueda.</p>
            <p>¡Es hora de registrar tu primera venta!</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ID Venta
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Producto
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Monto
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Fecha
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Vendedor
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredSales.map((sale, index) => (
                  <motion.tr
                    key={sale.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      #{sale.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {sale.product}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      ${sale.amount}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {sale.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {sale.employee}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium flex gap-2">
                      <button onClick={() => handlePrintTicket(sale)} className="text-blue-600 hover:text-blue-900" title="Imprimir Ticket">
                        <Printer size={18} />
                      </button>
                      <button onClick={() => handleGenerateInvoice(sale)} className="text-purple-600 hover:text-purple-900" title="Generar Factura">
                        <FileText size={18} />
                      </button>
                      <button onClick={() => handleDeleteSale(sale.id)} className="text-red-600 hover:text-red-900" title="Eliminar Venta">
                        <XCircle size={18} />
                      </button>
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

export default Sales;