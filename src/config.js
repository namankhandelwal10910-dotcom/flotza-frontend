export const apiUrl = (import.meta.env.VITE_BASE_URL || (import.meta.env.DEV ? 'http://localhost:1337' : '')).replace(/\/$/, '');
export const dashboardUrl = (import.meta.env.VITE_DASHBOARD_URL || (import.meta.env.DEV ? 'http://localhost:5154' : '')).replace(/\/$/, '');
