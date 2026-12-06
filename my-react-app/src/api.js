// 讀取 .env 中的 VITE_API_URL，沒有設定時使用假 API
export const API_URL = import.meta.env.VITE_API_URL || 'https://jsonplaceholder.typicode.com/todos';
export const IS_FAKE_API = API_URL.includes('jsonplaceholder');
