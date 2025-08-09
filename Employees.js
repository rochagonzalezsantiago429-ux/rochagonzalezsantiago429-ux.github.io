import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, PlusCircle, Search, XCircle } from 'lucide-react';

const Employees = ({ appData, updateAppData }) => {
  const [employeesData, setEmployeesData] = useState(appData.employees || []);
  const [showNewEmployeeForm, setShowNewEmployeeForm] = useState(false);
  const [newEmployee, setNewEmployee] = useState({ name: '', role: '' }); // Email eliminado
  const [searchTerm, setSearchTerm] = useState('');

  // Sincronizar con appData cuando cambie
  React.useEffect(() => {
    setEmployeesData(appData.employees || []);
  }, [appData.employees]);

  const handleAddEmployee = (e) => {
    e.preventDefault();
    if (newEmployee.name && newEmployee.role) { // Validación sin email
      const newId = employeesData.length > 0 ? Math.max(...employeesData.map(e => e.id)) + 1 : 1;
      const employeeToAdd = {
        id: newId,
        name: newEmployee.name,
        role: newEmployee.role,
      };
      const updatedEmployees = [...employeesData, employeeToAdd];
      updateAppData({ ...appData, employees: updatedEmployees });
      setNewEmployee({ name: '', role: '' }); // Reset sin email
      setShowNewEmployeeForm(false);
    }
  };

  const handleDeleteEmployee = (id) => {
    const updatedEmployees = employeesData.filter(employee => employee.id !== id);
    updateAppData({ ...appData, employees: updatedEmployees });
  };

  const filteredEmployees = employeesData.filter(employee =>
    employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-4xl font-extrabold text-gray-900 mb-8 flex items-center gap-3">
        <Users className="w-10 h-10 text-blue-600" />
        Gestión de Empleados
      </h1>

      <div className="flex justify-between items-center mb-6">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Buscar empleados..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-gray-900"
          />
        </div>
        <motion.button
          onClick={() => setShowNewEmployeeForm(true)}
          className="bg-blue-600 text-white py-3 px-6 rounded-xl font-semibold shadow-md hover:bg-blue-700 transition-all duration-300 flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <PlusCircle size={20} />
          Nuevo Empleado
        </motion.button>
      </div>

      {showNewEmployeeForm && (
        <motion.div
          className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg mb-6"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Agregar Nuevo Empleado</h2>
          <form onSubmit={handleAddEmployee} className="grid grid-cols-1 md:grid-cols-2 gap-4"> {/* Ajuste de columnas */}
            <div>
              <label htmlFor="employeeName" className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
              <input
                type="text"
                id="employeeName"
                value={newEmployee.name}
                onChange={(e) => setNewEmployee({ ...newEmployee, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Ej: Juan Pérez"
                required
              />
            </div>
            <div>
              <label htmlFor="employeeRole" className="block text-sm font-medium text-gray-700 mb-1">Rol</label>
              <input
                type="text"
                id="employeeRole"
                value={newEmployee.role}
                onChange={(e) => setNewEmployee({ ...newEmployee, role: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Ej: Vendedor, Gerente"
                required
              />
            </div>
            <div className="md:col-span-2 flex justify-end gap-3"> {/* Ajuste de span */}
              <motion.button
                type="button"
                onClick={() => setShowNewEmployeeForm(false)}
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
                Agregar Empleado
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
        {filteredEmployees.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            <p className="text-lg font-medium">No se encontraron empleados que coincidan con tu búsqueda.</p>
            <p>Intenta con otro nombre o rol, o agrega un nuevo empleado.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ID Empleado
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nombre
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Rol
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredEmployees.map((employee, index) => (
                  <motion.tr
                    key={employee.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      #{employee.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {employee.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {employee.role}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-blue-600 hover:text-blue-900 mr-4">Editar</button>
                      <button onClick={() => handleDeleteEmployee(employee.id)} className="text-red-600 hover:text-red-900">Eliminar</button>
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

export default Employees;