import Client from "./Client.js";

const AuthService = {
    login: (payload) => Client.post("/auth/login", payload),
    register: (payload) => Client.post("/auth/register", payload),
    getCurrentUser: () => Client.get("/auth/me"),
    logout: () => Client.post("/auth/logout"),
    verifyUser: (payload) => Client.post("/auth/verify-user", payload),
    resetPassword: (payload) => Client.post("/auth/reset-password", payload),
    changePassword: (payload) => Client.put("/auth/change-password", payload),
};

export default AuthService;