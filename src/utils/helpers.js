// Helper utilities

// Format currency (Ethiopian Birr)
export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-ET', {
        style: 'currency',
        currency: 'ETB',
        minimumFractionDigits: 0
    }).format(amount).replace('ETB', 'Br');
};

// Format date
export const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('en-eth', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
};

// Format date for input
export const formatDateForInput = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toISOString().split('T')[0];
};

// Get status badge class
export const getStatusClass = (status) => {
    const statusMap = {
        'active': 'badge-success',
        'paid': 'badge-success',
        'completed': 'badge-success',
        'pending': 'badge-warning',
        'in-progress': 'badge-info',
        'maintenance': 'badge-warning',
        'overdue': 'badge-error',
        'inactive': 'badge-error',
        'urgent': 'badge-error',
        'high': 'badge-error',
        'medium': 'badge-warning',
        'low': 'badge-info'
    };
    return statusMap[status] || 'badge-info';
};

// Calculate days until lease end
export const daysUntilLeaseEnd = (leaseEnd) => {
    const end = new Date(leaseEnd);
    const today = new Date();
    const diff = Math.ceil((end - today) / (1000 * 60 * 60 * 24));
    return diff;
};

// Generate unique ID
export const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Truncate text
export const truncateText = (text, maxLength = 50) => {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
};

// Get initials from name
export const getInitials = (name) => {
    if (!name) return '?';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
};

// Calculate percentage
export const calculatePercentage = (part, total) => {
    if (total === 0) return 0;
    return Math.round((part / total) * 100);
};
