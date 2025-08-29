import axios from "axios";

export const backendApi = axios.create({baseURL: 'http://localhost:3000/api'});

backendApi.interceptors.request.use(
    (config)=>{
        const accessToken = localStorage.getItem("token");
        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);