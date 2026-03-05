import axios from "axios"

const api = axios.create ({
    baseURL: "http://localhost:3001/api/v1"
})

/*Ajoute le token à chaque requête pour éviter les répétitions*/
api.interceptors.request.use((config) => {
    const token = sessionStorage.getItem("token")
    if(token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

export default api