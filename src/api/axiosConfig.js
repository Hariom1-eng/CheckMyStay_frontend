// import axios from "axios";

// const api = axios.create({
//     baseURL: "http://localhost:8087/auth",
//     headers: {
//         "Content-Type": "application/json",
//     },
// });

// export default api;

import axios from "axios";

const api = axios.create({

    baseURL: "http://localhost:8087",

});

api.interceptors.request.use((config) => {

    const token = localStorage.getItem("token");

    // Don't add token to auth endpoints (login, register, etc.)
    const isAuthEndpoint = config.url?.includes("/auth/login") || config.url?.includes("/auth/register");

    if (token && !isAuthEndpoint) {

        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default api;