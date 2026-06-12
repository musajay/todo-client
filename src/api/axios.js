import axios from 'axios';

const api = axios.create({
    baseURL: 'https://todo-api-production-c350.up.railway.app'
})

export default api;