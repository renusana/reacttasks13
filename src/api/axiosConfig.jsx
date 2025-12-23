// baseURL + interceptors

import axios from "axios";

// Create Axios Instance - Task 3
const api = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com",
    timeout: 7000,
    headers: {
        "Content-Type": "application/json",
    },
});


// ===============================
// Global Request Interceptor
// ===============================
api.interceptors.request.use(
    (config) => {
        console.log("REQUEST SENT:", config.method?.toUpperCase(), config.url);

        // Example: Add Auth Token if needed
        // const token = localStorage.getItem("token");
        // if (token) config.headers.Authorization = `Bearer ${token}`;

        return config;
    },
    (error) => {
        console.error("REQUEST ERROR:", error);
        return Promise.reject(error);
    }
);


// ===============================
// Global Response Interceptor
// ===============================
api.interceptors.response.use(
    (response) => {
        console.log("RESPONSE RECEIVED:", response.status);
        return response;
    },
    async (error) => {
        console.error("RESPONSE ERROR:", error.message);

        // ===============================
        // Retry Failed Requests (1 time)
        // ===============================
        const originalRequest = error.config;

        if (!originalRequest._retry && error.code !== "ERR_CANCELED") {
            originalRequest._retry = true;
            console.log("Retrying request...");
            return api(originalRequest);
        }

        return Promise.reject(error);
    }
);


// ===============================
// Cancel Request Support
// ===============================
export const createCancelToken = () => {
    const controller = new AbortController();
    return controller;
};


// Export axios instance
export default api;
