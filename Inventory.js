import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, PlusCircle, Search, XCircle } from 'lucide-react';

const Inventory = ({ appData, updateAppData }) => {
  const [inventoryData, setInventoryData] = useState(appData.inventory || []);
  const [showNewProductForm, setShowNewProductForm] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', stock: '', price: '' });
  const [searchTerm, setSearchTerm] = useState('');

  // Sincronizar con appData cuando cambie
  React.useEffect(() => {
    setInventoryData(appData.inventory || []);
  }, [appData.inventory]);

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (newProduct.name && newProduct.stock && newProduct.price) {
      const newId = inventoryData.length > 0 ? Math.max(...inventoryData.map(p => p.id)) + 1 : 1;
      const productToAdd = {
        id: newId,
        name: newProduct.name,
        stock: parseInt(newProduct.stock),
        price: `$${parseFloat(newProduct.price).toFixed(2)}`
      };
      const updatedInventory = [...inventoryData, productToAdd];
      updateAppData({ ...appData, inventory: updatedInventory });
      setNewProduct({ name: '', stock: '', price: '' });
      setShowNewProductForm(false);
    }
  };

  const handleDeleteProduct = (id) => {
    const updatedInventory = inventoryData.filter(product => product.id !== id);
    updateAppData({ ...appData, inventory: updatedInventory });
  };

  const filteredProducts = inventoryData.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-4xl font-extrabold text-gray-900 mb-8 flex items-center gap-3">
        <Package className="w-10 h-10 text-blue-600" />
        Gestión de Inventario
      </h1>

      <div className="flex justify-between items-center mb-6">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Buscar productos por nombre..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-gray-900"
          />
        </div>
        <motion.button
          onClick={() => setShowNewProductForm(true)}
          className="bg-blue-600 text-white py-3 px-6 rounded-xl font-semibold shadow-md hover:bg-blue-700 transition-all duration-300 flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <PlusCircle size={20} />
          Nuevo Producto
        </motion.button>
      </div>

      {showNewProductForm && (
        <motion.div
          className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-lg mb-6"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Agregar Nuevo Producto</h2>
          <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="productName" className="block text-sm font-medium text-gray-700 mb-1">Nombre del Producto</label>
              <input
                type="text"
                id="productName"
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Ej: Laptop Gamer"
                required
              />
            </div>
            <div>
              <label htmlFor="productStock" className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
              <input
                type="number"
                id="productStock"
                value={newProduct.stock}
                onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Cantidad disponible"
                required
              />
            </div>
            <div>
              <label htmlFor="productPrice" className="block text-sm font-medium text-gray-700 mb-1">Precio</label>
              <input
                type="number"
                id="productPrice"
                value={newProduct.price}
                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Precio unitario"
                step="0.01"
                required
              />
            </div>
            <div className="md:col-span-3 flex justify-end gap-3">
              <motion.button
                type="button"
                onClick={() => setShowNewProductForm(false)}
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
                Agregar Producto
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
        {filteredProducts.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            <p className="text-lg font-medium">No se encontraron productos que coincidan con tu búsqueda.</p>
            <p>Intenta con otro nombre, o agrega un nuevo producto.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ID Producto
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nombre
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Stock
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Precio
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredProducts.map((product, index) => (
                  <motion.tr
                    key={product.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      #{product.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {product.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {product.stock}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {product.price}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-blue-600 hover:text-blue-900 mr-4">Editar</button>
                      <button onClick={() => handleDeleteProduct(product.id)} className="text-red-600 hover:text-red-900">Eliminar</button>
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

export default Inventory;