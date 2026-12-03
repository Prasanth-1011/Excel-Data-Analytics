import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PasswordField from "../../components/Auth/PasswordField.jsx";
import AuthLayout from "../../layouts/AuthLayout.jsx";
import AuthService from "../../services/AuthService.js";

function Register({ onRegister }) {
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
        role: "user",
    });
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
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

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        setLoading(true);

        try {
            const response = await AuthService.register(formData);
            onRegister(response.data.user, response.data.token);
            navigate(
                response.data.user.role === "admin" ? "/admin" : "/dashboard",
            );
        } catch (requestError) {
            setError(
                requestError.response?.data?.message || "Registration failed",
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            introTitle="Join Excel Analytics"
            introDescription="Create your account and start analyzing data with powerful visualization tools."
        >
            <div className="mb-6">
                <h2 className="mb-2 text-3xl font-bold text-gray-800">
                    Create Account
                </h2>
                <p className="text-gray-600">
                    Fill in your details to get started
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

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label
                        htmlFor="role"
                        className="mb-1 block text-sm font-semibold text-gray-700"
                    >
                        Register As
                    </label>
                    <select
                        id="role"
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="user">
                            User (Upload &amp; Analyze)
                        </option>
                        <option value="admin">Admin (Requires Approval)</option>
                    </select>
                </div>

                <div>
                    <label
                        htmlFor="username"
                        className="mb-1 block text-sm font-semibold text-gray-700"
                    >
                        Username
                    </label>
                    <input
                        id="username"
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        placeholder="Enter Username"
                        required
                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div>
                    <label
                        htmlFor="email"
                        className="mb-1 block text-sm font-semibold text-gray-700"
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
                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                    inputClassName="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <PasswordField
                    label="Confirm Password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                    visible={confirmPasswordVisible}
                    onToggle={() =>
                        setConfirmPasswordVisible((previous) => !previous)
                    }
                    inputClassName="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="mt-4 w-full rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 py-3 font-semibold text-white shadow-lg transition hover:from-blue-600 hover:to-purple-700 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {loading ? "Creating Account..." : "Create Account"}
                </button>
            </form>

            <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="font-semibold text-blue-600 transition hover:text-purple-600"
                    >
                        Sign In
                    </Link>
                </p>
            </div>

            {formData.role === "admin" && (
                <div className="mt-4 rounded border-l-4 border-yellow-400 bg-yellow-50 p-3">
                    <p className="text-xs text-yellow-800">
                        <strong>Note:</strong> Admin accounts require approval
                        from a root administrator before activation.
                    </p>
                </div>
            )}
        </AuthLayout>
    );
}

export default Register;
