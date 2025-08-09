import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import AnimatedLogo from './components/AnimatedLogo';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import DashboardLayout from './components/DashboardLayout';
import DashboardHome from './pages/DashboardHome';
import Sales from './pages/Sales';
import Inventory from './pages/Inventory';
import Employees from './pages/Employees';
import Settings from './pages/Settings';
import Welcome from './pages/Welcome';
import Reports from './pages/Reports'; // Nueva página de reportes

import { isAuthenticated, loginUser, logoutUser, getAuthUser } from './utils/auth';
import { loadUserData, saveUserData } from './utils/dataStorage';

const App = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);
  const [appData, setAppData] = useState({});
  const [themeColor, setThemeColor] = useState('#3B82F6'); // Estado para el color del tema

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isAuthenticated()) {
      const user = getAuthUser();
      setCurrentUser(user);
      const userData = loadUserData(user.username);
      setAppData(userData);
      setThemeColor(userData.settings.themeColor); // Cargar color del tema
    }
  }, []);

  const handleLoginSuccess = (username) => {
    loginUser(username, 'fake-jwt-token'); // Simula un token
    const user = { username };
    setCurrentUser(user);
    const userData = loadUserData(user.username);
    setAppData(userData);
    setThemeColor(userData.settings.themeColor); // Cargar color del tema
  };

  const handleRegisterSuccess = (username) => {
    // Al registrar, inicializamos los datos del usuario y lo logueamos
    const initialData = {
      sales: [],
      inventory: [],
      employees: [],
      settings: {
        businessName: 'Mi Tienda Ventora',
        currency: 'USD',
        themeColor: '#3B82F6',
        notificationsEnabled: true,
        invoicePrefix: 'INV-',
        taxRate: 16,
        language: 'es',
      },
      reports: {
        weeklySales: [],
        employeeSales: {},
      }
    };
    saveUserData(username, initialData);
    handleLoginSuccess(username);
  };

  const handleLogout = () => {
    logoutUser();
    setCurrentUser(null);
    setAppData({});
    setThemeColor('#3B82F6'); // Resetear color del tema
  };

  const updateAppData = (newData) => {
    setAppData(newData);
    if (currentUser) {
      saveUserData(currentUser.username, newData);
    }
  };

  const updateThemeColor = (color) => {
    setThemeColor(color);
    updateAppData({
      ...appData,
      settings: {
        ...appData.settings,
        themeColor: color,
      },
    });
  };

  return (
    <Router>
      <style>{`
        :root {
          --primary-color: ${themeColor};
        }
        .bg-gradient-to-br.from-blue-600.to-indigo-700 {
          background-image: linear-gradient(to bottom right, var(--primary-color), ${themeColor.replace('#', '#') + 'B0'}); /* Un poco más oscuro */
        }
        .text-blue-600 { color: var(--primary-color); }
        .hover\\:text-blue-600:hover { color: var(--primary-color); }
        .bg-blue-100 { background-color: ${themeColor + '1A'}; } /* 10% opacidad */
        .text-blue-700 { color: ${themeColor.replace('#', '#') + 'B0'}; }
        .focus\\:ring-blue-500:focus { --tw-ring-color: ${themeColor + '80'}; }
        .focus\\:border-blue-500:focus { border-color: var(--primary-color); }
        .bg-blue-600 { background-color: var(--primary-color); }
        .hover\\:bg-blue-700:hover { background-color: ${themeColor.replace('#', '#') + 'B0'}; }
        .text-transparent.bg-clip-text.bg-gradient-to-r.from-blue-800.to-indigo-900 {
          background-image: linear-gradient(to right, ${themeColor.replace('#', '#') + 'D0'}, ${themeColor.replace('#', '#') + '80'});
        }
        .text-blue-500 { color: var(--primary-color); }
        .bg-blue-50 { background-color: ${themeColor + '0D'}; }
        .border-blue-500 { border-color: var(--primary-color); }
        .text-blue-800 { color: ${themeColor.replace('#', '#') + 'D0'}; }
        .text-blue-900 { color: ${themeColor.replace('#', '#') + 'F0'}; }
      `}</style>
      <AnimatePresence mode="wait">
        {showSplash ? (
          <motion.div
            key="splash"
            className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <AnimatedLogo />
          </motion.div>
        ) : (
          <Routes>
            <Route
              path="/"
              element={<Navigate to="/welcome" />}
            />
            <Route
              path="/welcome"
              element={
                currentUser ? (
                  <Navigate to="/dashboard" />
                ) : (
                  <Welcome />
                )
              }
            />
            <Route
              path="/login"
              element={
                currentUser ? (
                  <Navigate to="/dashboard" />
                ) : (
                  <motion.div
                    key="login"
                    className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                  >
                    <LoginForm onLoginSuccess={handleLoginSuccess} />
                  </motion.div>
                )
              }
            />
            <Route
              path="/register"
              element={
                currentUser ? (
                  <Navigate to="/dashboard" />
                ) : (
                  <motion.div
                    key="register"
                    className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                  >
                    <RegisterForm onRegisterSuccess={handleRegisterSuccess} />
                  </motion.div>
                )
              }
            />
            <Route
              path="/dashboard/*"
              element={
                currentUser ? (
                  <DashboardLayout onLogout={handleLogout}>
                    <Routes>
                      <Route index element={<DashboardHome appData={appData} />} />
                      <Route path="ventas" element={<Sales appData={appData} updateAppData={updateAppData} currentUser={currentUser} />} />
                      <Route path="inventario" element={<Inventory appData={appData} updateAppData={updateAppData} />} />
                      <Route path="empleados" element={<Employees appData={appData} updateAppData={updateAppData} />} />
                      <Route path="configuracion" element={<Settings appData={appData} updateAppData={updateAppData} updateThemeColor={updateThemeColor} />} />
                      <Route path="reportes" element={<Reports appData={appData} />} /> {/* Nueva ruta */}
                      <Route path="*" element={<Navigate to="/dashboard" />} />
                    </Routes>
                  </DashboardLayout>
                ) : (
                  <Navigate to="/login" />
                )
              }
            />
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        )}
      </AnimatePresence>
    </Router>
  );
};

export default App;