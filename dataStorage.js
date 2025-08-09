// Este archivo simulará una base de datos local para cada usuario.
// En una aplicación real, esto se manejaría con un backend y una base de datos.

const getUserDataKey = (username) => `ventora_data_${username}`;

export const loadUserData = (username) => {
  const data = localStorage.getItem(getUserDataKey(username));
  return data ? JSON.parse(data) : {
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
};

export const saveUserData = (username, data) => {
  localStorage.setItem(getUserDataKey(username), JSON.stringify(data));
};