import axios from "axios";

const Client = axios.create({
    baseURL: "http://localhost:5000/api" || process.env.VITE_APP_API_URL,
    withCredentials: true,
});

export const setAuthToken = (token) => {
    if (token) {
        Client.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
        delete Client.defaults.headers.common.Authorization;
    }
};

export default Client;
