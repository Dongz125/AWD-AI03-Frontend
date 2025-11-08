import axiosClient from './axiosConfig'

const userService = {
    register: async (email, password) => {
        return axiosClient.post('/user/register', { email, password })
    },

    login: async (email, password) => {
        return axiosClient.post('/user/login', { email, password })
    },
}

export default userService
