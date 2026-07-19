import api from "./axiosConfig";

export const loginUser = async (data) => {
    const response = await api.post("/auth/login", data);
    return response.data;
};

export const sendOtp = async (data) => {
    const response = await api.post("/auth/send-otp", data);
    return response.data;
};

export const verifyOtp = async (data) => {
    const response = await api.post("/auth/verify-otp", data);
    return response.data;
};

export const logoutUser = async () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    return true;
};