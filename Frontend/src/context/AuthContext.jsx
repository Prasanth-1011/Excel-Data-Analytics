import { createContext, useEffect, useState } from "react";

import AuthService from "../services/AuthService.js";
import { setAuthToken } from "../services/Client.js";

export const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        const restoreSession = async () => {
            const token = localStorage.getItem("token");

            if (!token) {
                setLoading(false);
                return;
            }

            setAuthToken(token);

            try {
                const response = await AuthService.getCurrentUser();
                if (isMounted) {
                    setUser(response.data.user);
                }
            } catch (error) {
                localStorage.removeItem("token");
                setAuthToken(null);
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        restoreSession();
        return () => {
            isMounted = false;
        };
    }, []);

    const login = (userData, token) => {
        setUser(userData);
        localStorage.setItem("token", token);
        setAuthToken(token);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("token");
        setAuthToken(null);
        return AuthService.logout();
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
