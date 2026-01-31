// Storage utility for localStorage persistence

const STORAGE_KEYS = {
    PROPERTIES: 'pms_properties',
    TENANTS: 'pms_tenants',
    PAYMENTS: 'pms_payments',
    MAINTENANCE: 'pms_maintenance',
    SETTINGS: 'pms_settings'
};

// Initialize with sample data if empty
export const initializeData = () => {
    if (!localStorage.getItem(STORAGE_KEYS.PROPERTIES)) {
        const sampleProperties = [
            { id: '1', name: 'Tsehay Realstate', address: 'Bole, Addis Ababa', type: 'Villa', units: 8, rentAmount: 45000, status: 'active', image: null, createdAt: new Date().toISOString() },
            { id: '2', name: 'Ayat Apartment', address: 'Ayat, Addis Ababa', type: 'Apartment', units: 48, rentAmount: 25000, status: 'active', image: null, createdAt: new Date().toISOString() },
            { id: '3', name: 'Noh Realstate', address: 'CMC, Addis Ababa', type: 'Condo', units: 36, rentAmount: 35000, status: 'active', image: null, createdAt: new Date().toISOString() },
            { id: '4', name: 'Summit Residence', address: 'Sarbet, Addis Ababa', type: 'Townhouse', units: 12, rentAmount: 55000, status: 'maintenance', image: null, createdAt: new Date().toISOString() },
        ];
        localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(sampleProperties));
    }

    if (!localStorage.getItem(STORAGE_KEYS.TENANTS)) {
        const sampleTenants = [
            { id: '1', name: 'Abebe Kebede', email: 'abebe@example.com', phone: '0911-123456', propertyId: '1', unitNumber: 'V-01', leaseStart: '2024-01-01', leaseEnd: '2025-01-01', rentAmount: 45000, status: 'active' },
            { id: '2', name: 'Tigist Haile', email: 'tigist@example.com', phone: '0912-234567', propertyId: '2', unitNumber: 'A-101', leaseStart: '2024-03-15', leaseEnd: '2025-03-15', rentAmount: 25000, status: 'active' },
            { id: '3', name: 'Dawit Mengistu', email: 'dawit@example.com', phone: '0913-345678', propertyId: '3', unitNumber: 'C-205', leaseStart: '2024-06-01', leaseEnd: '2025-06-01', rentAmount: 35000, status: 'active' },
            { id: '4', name: 'Meron Tadesse', email: 'meron@example.com', phone: '0914-456789', propertyId: '2', unitNumber: 'A-305', leaseStart: '2024-02-01', leaseEnd: '2025-02-01', rentAmount: 25000, status: 'pending' },
        ];
        localStorage.setItem(STORAGE_KEYS.TENANTS, JSON.stringify(sampleTenants));
    }

    if (!localStorage.getItem(STORAGE_KEYS.PAYMENTS)) {
        const samplePayments = [
            { id: '1', tenantId: '1', propertyId: '1', amount: 45000, date: '2024-12-01', status: 'paid', method: 'Bank Transfer', notes: 'Tahsas rent' },
            { id: '2', tenantId: '2', propertyId: '2', amount: 25000, date: '2024-12-01', status: 'paid', method: 'CBE Birr', notes: 'Tahsas rent' },
            { id: '3', tenantId: '3', propertyId: '3', amount: 35000, date: '2024-12-01', status: 'paid', method: 'Check', notes: 'Tahsas rent' },
            { id: '4', tenantId: '4', propertyId: '2', amount: 25000, date: '2024-12-01', status: 'pending', method: 'Pending', notes: 'Tahsas rent - awaiting payment' },
            { id: '5', tenantId: '1', propertyId: '1', amount: 45000, date: '2025-01-01', status: 'overdue', method: 'Pending', notes: 'Tir rent - overdue' },
        ];
        localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify(samplePayments));
    }

    if (!localStorage.getItem(STORAGE_KEYS.MAINTENANCE)) {
        const sampleMaintenance = [
            { id: '1', propertyId: '1', tenantId: '1', title: 'Water Pipe Leak', description: 'Kitchen water pipe leaking', priority: 'medium', status: 'in-progress', createdAt: '2024-12-20' },
            { id: '2', propertyId: '2', tenantId: '4', title: 'Generator Issue', description: 'Backup generator not working properly', priority: 'high', status: 'pending', createdAt: '2024-12-25' },
            { id: '3', propertyId: '4', tenantId: null, title: 'Parking Gate Repair', description: 'Main gate motor needs replacement', priority: 'urgent', status: 'pending', createdAt: '2024-12-28' },
            { id: '4', propertyId: '3', tenantId: '3', title: 'Window Replacement', description: 'Broken window glass needs replacement', priority: 'low', status: 'completed', createdAt: '2024-12-10' },
        ];
        localStorage.setItem(STORAGE_KEYS.MAINTENANCE, JSON.stringify(sampleMaintenance));
    }
};

// Generic CRUD operations
export const getData = (key) => {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
};

export const setData = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
};

export const addItem = (key, item) => {
    const data = getData(key);
    const newItem = { ...item, id: generateId(), createdAt: new Date().toISOString() };
    data.push(newItem);
    setData(key, data);
    return newItem;
};

export const updateItem = (key, id, updates) => {
    const data = getData(key);
    const index = data.findIndex(item => item.id === id);
    if (index !== -1) {
        data[index] = { ...data[index], ...updates };
        setData(key, data);
        return data[index];
    }
    return null;
};

export const deleteItem = (key, id) => {
    const data = getData(key);
    const filtered = data.filter(item => item.id !== id);
    setData(key, filtered);
    return filtered;
};

export const getItemById = (key, id) => {
    const data = getData(key);
    return data.find(item => item.id === id);
};

// Generate unique ID
const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Specific getters
export const getProperties = () => getData(STORAGE_KEYS.PROPERTIES);
export const getTenants = () => getData(STORAGE_KEYS.TENANTS);
export const getPayments = () => getData(STORAGE_KEYS.PAYMENTS);
export const getMaintenance = () => getData(STORAGE_KEYS.MAINTENANCE);

// Specific setters
export const addProperty = (property) => addItem(STORAGE_KEYS.PROPERTIES, property);
export const addTenant = (tenant) => addItem(STORAGE_KEYS.TENANTS, tenant);
export const addPayment = (payment) => addItem(STORAGE_KEYS.PAYMENTS, payment);
export const addMaintenanceRequest = (request) => addItem(STORAGE_KEYS.MAINTENANCE, request);

export const updateProperty = (id, updates) => updateItem(STORAGE_KEYS.PROPERTIES, id, updates);
export const updateTenant = (id, updates) => updateItem(STORAGE_KEYS.TENANTS, id, updates);
export const updatePayment = (id, updates) => updateItem(STORAGE_KEYS.PAYMENTS, id, updates);
export const updateMaintenanceRequest = (id, updates) => updateItem(STORAGE_KEYS.MAINTENANCE, id, updates);

export const deleteProperty = (id) => deleteItem(STORAGE_KEYS.PROPERTIES, id);
export const deleteTenant = (id) => deleteItem(STORAGE_KEYS.TENANTS, id);
export const deletePayment = (id) => deleteItem(STORAGE_KEYS.PAYMENTS, id);
export const deleteMaintenanceRequest = (id) => deleteItem(STORAGE_KEYS.MAINTENANCE, id);

export const getPropertyById = (id) => getItemById(STORAGE_KEYS.PROPERTIES, id);
export const getTenantById = (id) => getItemById(STORAGE_KEYS.TENANTS, id);

export { STORAGE_KEYS };
