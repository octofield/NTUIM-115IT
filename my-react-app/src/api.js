// 預設使用公開的假 API；有自己後端的話改成 '/api/todos'
export const API_URL = 'https://jsonplaceholder.typicode.com/todos';
export const IS_FAKE_API = API_URL.includes('jsonplaceholder');
