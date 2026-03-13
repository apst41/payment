import axios from "axios"

const axiosClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
    },
})

/*
REQUEST INTERCEPTOR
Runs before every request
*/
axiosClient.interceptors.request.use(
    (config) => {

        const token = localStorage.getItem("token")

        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }

        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

/*
RESPONSE INTERCEPTOR
Runs after every response
*/
axiosClient.interceptors.response.use(
    (response) => {
        return response
    },
    (error) => {

        if (error.response?.status === 401) {
            console.log("Unauthorized")
            // example redirect
            // window.location.href = "/login"
        }

        return Promise.reject(error)
    }
)

export default axiosClient