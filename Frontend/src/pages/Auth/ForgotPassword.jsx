import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PasswordField from "../../components/Auth/PasswordField.jsx";
import AuthLayout from "../../layouts/AuthLayout.jsx";
import AuthService from "../../services/AuthService.js";

const resetSteps = [
    {
        title: "Verify Identity",
        description: "Enter your username and email.",
    },
    {
        title: "New Password",
        description: "Set your new secure password.",
    },
    {
        title: "Complete",
        description: "Log in with your new password.",
    },
];

function ForgotPassword() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        newPassword: "",
        confirmPassword: "",
    });
    const [newPasswordVisible, setNewPasswordVisible] = useState(false);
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

    const handleVerify = async (event) => {
        event.preventDefault();
        setError("");
        setLoading(true);

        try {
            await AuthService.verifyUser({
                username: formData.username,
                email: formData.email,
            });
            setStep(2);
        } catch (requestError) {
            setError(
                requestError.response?.data?.message ||
                    "User verification failed. Please check your username and email.",
            );
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async (event) => {
        event.preventDefault();
        setError("");

        if (formData.newPassword !== formData.confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        if (formData.newPassword.length < 6) {
            setError("Password must be at least 6 characters");
            return;
        }

        setLoading(true);

        try {
            await AuthService.resetPassword({
                username: formData.username,
                email: formData.email,
                newPassword: formData.newPassword,
            });
            alert(
                "Password reset successfully! Please login with your new password.",
            );
            navigate("/login");
        } catch (requestError) {
            setError(
                requestError.response?.data?.message ||
                    "Failed to reset password",
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            introTitle="Reset Password"
            introDescription="Verify your identity and set a new password for your account."
            steps={resetSteps}
            activeStep={step}
        >
            <div className="mb-6">
                <h2 className="mb-2 text-3xl font-bold text-gray-800">
                    {step === 1 ? "Verify Your Identity" : "Set New Password"}
                </h2>
                <p className="text-gray-600">
                    {step === 1
                        ? "Enter your username and email to continue"
                        : "Enter your new password"}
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

            {step === 1 ? (
                <form onSubmit={handleVerify} className="space-y-4">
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
                            placeholder="Enter your username"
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
                            placeholder="Enter your registered email"
                            required
                            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-2 w-full rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 py-3 font-semibold text-white shadow-lg transition hover:from-blue-600 hover:to-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading ? "Verifying..." : "Verify Identity"}
                    </button>
                </form>
            ) : (
                <form onSubmit={handleResetPassword} className="space-y-4">
                    <div className="mb-2 rounded-lg border border-green-200 bg-green-50 p-3">
                        <p className="text-xs font-medium text-green-800">
                            ✓ Identity verified! Now set your new password.
                        </p>
                    </div>
                    <PasswordField
                        label="New Password"
                        name="newPassword"
                        value={formData.newPassword}
                        onChange={handleChange}
                        placeholder="Enter new password (min 6 characters)"
                        required
                        visible={newPasswordVisible}
                        onToggle={() =>
                            setNewPasswordVisible((previous) => !previous)
                        }
                        inputClassName="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <PasswordField
                        label="Confirm New Password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder="Re-enter new password"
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
                        className="mt-2 w-full rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 py-3 font-semibold text-white shadow-lg transition hover:from-blue-600 hover:to-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading ? "Resetting..." : "Reset Password"}
                    </button>
                    <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="w-full rounded-lg bg-gray-100 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-200"
                    >
                        Back to Verification
                    </button>
                </form>
            )}

            <div className="mt-6 text-center">
                <Link
                    to="/login"
                    className="flex items-center justify-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-purple-600"
                >
                    <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M10 19l-7-7m0 0l7-7m-7 7h18"
                        />
                    </svg>
                    Back to Login
                </Link>
            </div>
        </AuthLayout>
    );
}

export default ForgotPassword;
