import {
    BrowserRouter as Router,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";

import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import ChangePassword from "./pages/Auth/ChangePassword";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import ProtectedRoute from "./components/Auth/ProtectedRoute";

import UserDashboard from "./pages/Dashboard/UserDashboard";
import AdminDashboard from "./pages/Dashboard/AdminDashboard";
import IntermediateAdminPage from "./pages/Dashboard/IntermediateAdminPage";

import UploadFile from "./pages/UploadFile";
import DataVisualization from "./pages/DataVisualization";

import useAuth from "./hooks/useAuth.js";
import { AuthProvider } from "./context/AuthContext.jsx";

function AppRoutes() {
    const { user, loading, login, logout } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-xl">Loading...</div>
            </div>
        );
    }

    return (
        <Router>
            <Routes>
                <Route
                    path="/login"
                    element={
                        user ? (
                            <Navigate
                                to={
                                    user.role === "admin"
                                        ? "/admin"
                                        : "/dashboard"
                                }
                            />
                        ) : (
                            <Login onLogin={login} />
                        )
                    }
                />
                <Route
                    path="/register"
                    element={
                        user ? (
                            <Navigate
                                to={
                                    user.role === "admin"
                                        ? "/admin"
                                        : "/dashboard"
                                }
                            />
                        ) : (
                            <Register onRegister={login} />
                        )
                    }
                />
                <Route
                    path="/forgot-password"
                    element={
                        user ? (
                            <Navigate
                                to={
                                    user.role === "admin"
                                        ? "/admin"
                                        : "/dashboard"
                                }
                            />
                        ) : (
                            <ForgotPassword />
                        )
                    }
                />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute user={user} requiredRole="user">
                            <UserDashboard
                                user={user}
                                onLogout={logout}
                            />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/upload"
                    element={
                        <ProtectedRoute user={user} requiredRole="user">
                            <UploadFile user={user} />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/visualize/:fileId"
                    element={
                        <ProtectedRoute user={user} requiredRole="user">
                            <DataVisualization user={user} />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/change-password"
                    element={
                        <ProtectedRoute user={user}>
                            <ChangePassword />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute user={user} requiredRole="admin">
                            {user && user.status === "pending" ? (
                                <IntermediateAdminPage
                                    onLogout={logout}
                                />
                            ) : (
                                <AdminDashboard
                                    user={user}
                                    onLogout={logout}
                                />
                            )}
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/"
                    element={
                        <Navigate
                            to={
                                user
                                    ? user.role === "admin"
                                        ? "/admin"
                                        : "/dashboard"
                                    : "/login"
                            }
                        />
                    }
                />
            </Routes>
        </Router>
    );
}

function App() {
    return (
        <AuthProvider>
            <AppRoutes />
        </AuthProvider>
    );
}

export default App;
