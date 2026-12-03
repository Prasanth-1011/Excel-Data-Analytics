import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PasswordField from "../../components/Auth/PasswordField.jsx";
import AuthLayout from "../../layouts/AuthLayout.jsx";
import AuthService from "../../services/AuthService.js";

function Login({ onLogin }) {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        role: "user",
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [passwordVisible, setPasswordVisible] = useState(false);
    const navigate = useNavigate();

    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value,
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await AuthService.login(formData);
            onLogin(response.data.user, response.data.token);
            navigate(
                response.data.user.role === "admin" ? "/admin" : "/dashboard",
            );
        } catch (requestError) {
            setError(requestError.response?.data?.message || "Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            introTitle="Excel Analytics Platform"
            introDescription="Powerful data visualization and analytics tool designed for modern businesses."
        >
            <div className="mb-8">
                <h2 className="mb-2 text-3xl font-bold text-gray-800">
                    Welcome Back
                </h2>
                <p className="text-gray-600">
                    Sign in to access your dashboard and analytics
                </p>
            </div>

            {error && (
                <div
                    role="alert"
                    className="mb-6 rounded border-l-4 border-red-500 bg-red-50 px-4 py-3 text-red-700"
                >
                    <p className="font-medium">Error</p>
                    <p className="text-sm">{error}</p>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label
                        htmlFor="role"
                        className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                        Login As
                    </label>
                    <select
                        id="role"
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>

                <div>
                    <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                        Email Address
                    </label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter Mail"
                        required
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <PasswordField
                    label="Password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                    visible={passwordVisible}
                    onToggle={() => setPasswordVisible((previous) => !previous)}
                    labelAccessory={
                        <Link
                            to="/forgot-password"
                            className="text-xs font-semibold text-blue-600 transition hover:text-purple-600"
                        >
                            Forgot Password?
                        </Link>
                    }
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 py-3 font-semibold text-white shadow-lg transition hover:from-blue-600 hover:to-purple-700 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {loading ? "Signing In..." : "Sign In"}
                </button>
            </form>

            <div className="mt-6 text-center">
                <p className="text-gray-600">
                    Don&apos;t have an account?{" "}
                    <Link
                        to="/register"
                        className="font-semibold text-blue-600 transition hover:text-purple-600"
                    >
                        Create Account
                    </Link>
                </p>
            </div>
        </AuthLayout>
    );
}

export default Login;
