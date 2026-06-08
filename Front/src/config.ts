/** Базовый URL API. В dev можно оставить пустым — запросы пойдут через proxy Vite на :8080 */
export const API_BASE_URL = import.meta.env.VITE_API_URL ?? '/api';

/** true = данные из localStorage/mock, без бэкенда */
export const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';
