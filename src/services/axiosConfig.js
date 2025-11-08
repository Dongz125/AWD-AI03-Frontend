import axios from 'axios'

const axiosClient = axios.create({
    baseURL: 'https://awd-ai03-backend.onrender.com',
    headers: {
        'Content-Type': 'application/json',
    },
})

axiosClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

axiosClient.interceptors.response.use(
    (response) => response.data,
    (error) => {
        // Bắt lỗi chung (nếu có)
        if (error.response) {
            return error.response.data
        }
        return {
            status: 'error',
            code: 500,
            data: null,
            message: 'Lỗi kết nối đến server',
        }
    },
)

export default axiosClient
