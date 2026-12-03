import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import UserFilesPanel from "../../components/Dashboard/User/UserFilesPanel.jsx";
import UserStatsGrid from "../../components/Dashboard/User/UserStatsGrid.jsx";
import DashboardHeader from "../../components/Shared/DashboardHeader.jsx";
import UploadService from "../../services/UploadService.js";
import UserService from "../../services/UserService.js";

function UserDashboard({ user, onLogout }) {
    const [stats, setStats] = useState(null);
    const [files, setFiles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const navigate = useNavigate();

    const fetchData = useCallback(async () => {
        try {
            const [statsResponse, filesResponse] = await Promise.all([
                UserService.getStats(),
                UserService.getFiles(),
            ]);
            setStats(statsResponse.data);
            setFiles(filesResponse.data);
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const handleDelete = async (fileId) => {
        if (window.confirm("Are you sure you want to delete this file?")) {
            try {
                await UploadService.deleteFile(fileId);
                void fetchData();
            } catch (error) {
                alert("Error deleting file");
            }
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50">
                <div className="mb-4 h-12 w-12 animate-spin rounded-full border-b-2 border-blue-600" />
                <p className="font-medium text-gray-500">
                    Loading your dashboard...
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50/50">
            <DashboardHeader user={user} onLogout={onLogout} />
            <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-600 p-6 text-white shadow-xl shadow-blue-500/10 sm:p-8">
                    <div className="relative z-10 max-w-2xl">
                        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                            Analytics Dashboard Active
                        </span>
                        <h1 className="mb-2 text-2xl font-extrabold tracking-tight sm:text-4xl">
                            Welcome back, {user?.username}! 👋
                        </h1>
                        <p className="mb-6 text-sm leading-relaxed text-blue-100 sm:text-base">
                            Upload your Excel spreadsheet, generate instant
                            visual insights, and export beautiful reports in
                            seconds.
                        </p>
                        <Link
                            to="/upload"
                            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-blue-600 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50"
                        >
                            <svg
                                className="h-5 w-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                                />
                            </svg>
                            Upload New Excel File
                        </Link>
                    </div>
                    <div className="pointer-events-none absolute -bottom-10 -right-10 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
                    <div className="pointer-events-none absolute -top-10 right-36 h-48 w-48 rounded-full bg-purple-400/20 blur-xl" />
                </section>

                <UserStatsGrid stats={stats} />
                <UserFilesPanel
                    files={files}
                    searchQuery={searchQuery}
                    onSearchChange={(event) =>
                        setSearchQuery(event.target.value)
                    }
                    onVisualize={(fileId) => navigate(`/visualize/${fileId}`)}
                    onDelete={handleDelete}
                />
            </main>
        </div>
    );
}

export default UserDashboard;
