import { Link } from "react-router-dom";

const palettes = {
    user: {
        brand: "from-blue-600 to-purple-600",
        shadow: "shadow-blue-500/20",
        avatar: "bg-blue-600",
        hover: "hover:text-blue-600",
    },
    admin: {
        brand: "from-purple-600 to-indigo-600",
        shadow: "shadow-purple-500/20",
        avatar: "bg-purple-600",
        hover: "hover:text-purple-600",
    },
};

function DashboardHeader({ user, onLogout, variant = "user" }) {
    const isAdmin = variant === "admin";
    const palette = palettes[variant];

    return (
        <nav className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
            <div className="mx-auto flex min-h-16 max-w-7xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
                <div className="flex min-w-0 items-center gap-3">
                    <div
                        className={`rounded-xl bg-gradient-to-tr ${palette.brand} p-2 text-white shadow-md ${palette.shadow}`}
                        aria-hidden="true"
                    >
                        <svg
                            className="h-6 w-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            {isAdmin ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                                />
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                                />
                            )}
                        </svg>
                    </div>
                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                            <h1 className="truncate text-xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 bg-clip-text text-transparent">
                                {isAdmin ? "Admin Console" : "Excel Analytics"}
                            </h1>
                            {isAdmin && user?.root && (
                                <span className="rounded-full border border-amber-200 bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-800">
                                    Root Admin
                                </span>
                            )}
                        </div>
                        <span className="text-xs font-medium text-slate-500">
                            {isAdmin
                                ? "System Control Center"
                                : "User Workspace"}
                        </span>
                    </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
                    <div className="flex min-w-0 items-center gap-2 rounded-full border border-slate-200/60 bg-slate-100/80 px-3 py-1.5">
                        <div
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white shadow-sm ${palette.avatar}`}
                        >
                            {user?.username
                                ? user.username.charAt(0).toUpperCase()
                                : isAdmin
                                  ? "A"
                                  : "U"}
                        </div>
                        <span className="max-w-[120px] truncate text-sm font-medium text-slate-700">
                            {user?.username}
                        </span>
                    </div>

                    <Link
                        to="/change-password"
                        className={`hidden items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 sm:flex ${palette.hover}`}
                    >
                        <svg
                            className="h-4 w-4 text-slate-500"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
                            />
                        </svg>
                        Password
                    </Link>

                    <button
                        onClick={onLogout}
                        className="flex items-center gap-1.5 rounded-lg border border-red-200/80 bg-red-50 px-3.5 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-100"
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
                                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                            />
                        </svg>
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
}

export default DashboardHeader;
