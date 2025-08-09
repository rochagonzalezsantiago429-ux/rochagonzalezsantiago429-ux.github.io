import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Save, Palette, Bell, DollarSign, Globe, Printer, Cloud, Key, ShoppingBag } from 'lucide-react';

const Settings = ({ appData, updateAppData, updateThemeColor }) => {
  const [businessName, setBusinessName] = useState(appData.settings.businessName);
  const [currency, setCurrency] = useState(appData.settings.currency);
  const [themeColor, setThemeColor] = useState(appData.settings.themeColor);
  const [notificationsEnabled, setNotificationsEnabled] = useState(appData.settings.notificationsEnabled);
  const [invoicePrefix, setInvoicePrefix] = useState(appData.settings.invoicePrefix);
  const [taxRate, setTaxRate] = useState(appData.settings.taxRate);
  const [language, setLanguage] = useState(appData.settings.language);

  // Sincronizar estados locales con appData cuando cambie
  useEffect(() => {
    setBusinessName(appData.settings.businessName);
    setCurrency(appData.settings.currency);
    setThemeColor(appData.settings.themeColor);
    setNotificationsEnabled(appData.settings.notificationsEnabled);
    setInvoicePrefix(appData.settings.invoicePrefix);
    setTaxRate(appData.settings.taxRate);
    setLanguage(appData.settings.language);
  }, [appData.settings]);

  const handleSaveChanges = (e) => {
    e.preventDefault();
    const updatedSettings = {
      businessName,
      currency,
      themeColor,
      notificationsEnabled,
      invoicePrefix,
      taxRate: parseFloat(taxRate),
      language,
    };
    updateAppData({ ...appData, settings: updatedSettings });
    updateThemeColor(themeColor); // Actualizar el color del tema en App.js
    alert('Configuración guardada con éxito.');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-4xl font-extrabold text-gray-900 mb-8 flex items-center gap-3">
        <SettingsIcon className="w-10 h-10 text-blue-600" />
        Configuración de la Aplicación
      </h1>

      <motion.div
        className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-8 shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Ajustes Generales del Negocio
        </h2>
        <form onSubmit={handleSaveChanges} className="space-y-8">
          {/* Sección de Información General */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-b pb-6 border-gray-200">
            <div>
              <label htmlFor="businessName" className="block text-sm font-medium text-gray-700 mb-2">
                <span className="flex items-center gap-2"><ShoppingBag size={18} /> Nombre del Negocio</span>
              </label>
              <input
                type="text"
                id="businessName"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-gray-900"
                placeholder="Ej: Mi Tienda de Ventas"
              />
            </div>
            <div>
              <label htmlFor="currency" className="block text-sm font-medium text-gray-700 mb-2">
                <span className="flex items-center gap-2"><DollarSign size={18} /> Moneda Predeterminada</span>
              </label>
              <select
                id="currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-gray-900 bg-white"
              >
                <option value="USD">Dólar Estadounidense (USD)</option>
                <option value="EUR">Euro (EUR)</option>
                <option value="MXN">Peso Mexicano (MXN)</option>
                <option value="CLP">Peso Chileno (CLP)</option>
                <option value="ARS">Peso Argentino (ARS)</option>
                <option value="COP">Peso Colombiano (COP)</option>
              </select>
            </div>
          </div>

          {/* Sección de Apariencia y Notificaciones */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-b pb-6 border-gray-200">
            <div>
              <label htmlFor="themeColor" className="block text-sm font-medium text-gray-700 mb-2">
                <span className="flex items-center gap-2"><Palette size={18} /> Color Principal de la Aplicación</span>
              </label>
              <input
                type="color"
                id="themeColor"
                value={themeColor}
                onChange={(e) => setThemeColor(e.target.value)}
                className="w-full h-12 border border-gray-300 rounded-xl cursor-pointer"
                title="Elige el color principal de tu aplicación"
              />
              <p className="text-xs text-gray-500 mt-1">Personaliza la apariencia de Ventora.</p>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="notificationsEnabled"
                checked={notificationsEnabled}
                onChange={(e) => setNotificationsEnabled(e.target.checked)}
                className="h-5 w-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
              />
              <label htmlFor="notificationsEnabled" className="ml-3 block text-sm font-medium text-gray-700">
                <span className="flex items-center gap-2"><Bell size={18} /> Habilitar Notificaciones</span>
                <p className="text-xs text-gray-500">Recibe alertas importantes sobre tu negocio.</p>
              </label>
            </div>
          </div>

          {/* Sección de Facturación y Localización */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-b pb-6 border-gray-200">
            <div>
              <label htmlFor="invoicePrefix" className="block text-sm font-medium text-gray-700 mb-2">
                <span className="flex items-center gap-2"><Printer size={18} /> Prefijo de Facturas</span>
              </label>
              <input
                type="text"
                id="invoicePrefix"
                value={invoicePrefix}
                onChange={(e) => setInvoicePrefix(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-gray-900"
                placeholder="Ej: FACT-"
              />
              <p className="text-xs text-gray-500 mt-1">Define el prefijo para tus números de factura.</p>
            </div>
            <div>
              <label htmlFor="taxRate" className="block text-sm font-medium text-gray-700 mb-2">
                <span className="flex items-center gap-2"><DollarSign size={18} /> Tasa de Impuestos (%)</span>
              </label>
              <input
                type="number"
                id="taxRate"
                value={taxRate}
                onChange={(e) => setTaxRate(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-gray-900"
                placeholder="Ej: 16"
                min="0"
                max="100"
              />
              <p className="text-xs text-gray-500 mt-1">Porcentaje de impuestos aplicado a las ventas.</p>
            </div>
            <div>
              <label htmlFor="language" className="block text-sm font-medium text-gray-700 mb-2">
                <span className="flex items-center gap-2"><Globe size={18} /> Idioma de la Interfaz</span>
              </label>
              <select
                id="language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-gray-900 bg-white"
              >
                <option value="es">Español</option>
                <option value="en">English</option>
                <option value="fr">Français</option>
              </select>
              <p className="text-xs text-gray-500 mt-1">Cambia el idioma de la aplicación.</p>
            </div>
          </div>

          {/* Sección de Seguridad y Datos (simulada) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <span className="flex items-center gap-2"><Cloud size={18} /> Copia de Seguridad</span>
              </label>
              <motion.button
                type="button"
                className="w-full bg-gray-100 text-gray-700 py-3 px-6 rounded-xl font-semibold shadow-md hover:bg-gray-200 transition-all duration-300 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => alert('Copia de seguridad iniciada. Esto puede tardar unos momentos.')}
              >
                Realizar Copia de Seguridad Ahora
              </motion.button>
              <p className="text-xs text-gray-500 mt-1">Guarda tus datos de forma segura.</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <span className="flex items-center gap-2"><Key size={18} /> Cambiar Contraseña</span>
              </label>
              <motion.button
                type="button"
                className="w-full bg-gray-100 text-gray-700 py-3 px-6 rounded-xl font-semibold shadow-md hover:bg-gray-200 transition-all duration-300 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => alert('Se ha enviado un enlace para restablecer tu contraseña a tu correo electrónico registrado.')}
              >
                Solicitar Cambio de Contraseña
              </motion.button>
              <p className="text-xs text-gray-500 mt-1">Mantén tu cuenta segura y actualizada.</p>
            </div>
          </div>

          {/* Botón de Guardar */}
          <motion.button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 mt-10"
            whileHover={{ scale: 1.02, boxShadow: "0 10px 20px rgba(0, 0, 0, 0.2)" }}
            whileTap={{ scale: 0.98 }}
          >
            <Save size={20} />
            Guardar Todos los Cambios
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default Settings;