import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingBag, TrendingUp, Users, Package } from 'lucide-react';

const Welcome = () => {
  const features = [
    {
      icon: TrendingUp,
      title: 'Control de Ventas',
      description: 'Registra y monitorea cada transacción para una gestión financiera precisa.',
    },
    {
      icon: Package,
      title: 'Gestión de Inventario',
      description: 'Mantén un control detallado de tu stock y optimiza tus existencias.',
    },
    {
      icon: Users,
      title: 'Administración de Empleados',
      description: 'Organiza y gestiona a tu equipo de trabajo de manera eficiente.',
    },
  ];

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex flex-col items-center justify-center p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        className="text-center mb-12"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.7 }}
      >
        <ShoppingBag className="w-24 h-24 text-blue-600 mx-auto mb-4" />
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
          Bienvenido a <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-700">Ventora</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          La herramienta definitiva para optimizar la gestión de tu negocio.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mb-12">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-8 shadow-xl text-center"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 + index * 0.2, duration: 0.7 }}
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)" }}
          >
            <feature.icon className="w-16 h-16 text-blue-500 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-gray-800 mb-4">{feature.title}</h3>
            <p className="text-gray-600 leading-relaxed">{feature.description}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="text-center"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.7 }}
      >
        <Link
          to="/login"
          className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-xl font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
        >
          Empezar Ahora
        </Link>
        <p className="mt-4 text-gray-600">
          ¿Ya tienes una cuenta?{' '}
          <Link to="/login" className="text-blue-600 hover:text-blue-800 font-semibold">
            Inicia Sesión
          </Link>
        </p>
      </motion.div>
    </motion.div>
  );
};

export default Welcome;