import { useCallback, useEffect, useState } from "react";
import AdminAdminsPanel from "../../components/Dashboard/Admin/AdminAdminsPanel.jsx";
import AdminFilesPanel from "../../components/Dashboard/Admin/AdminFilesPanel.jsx";
import AdminOverview from "../../components/Dashboard/Admin/AdminOverview.jsx";
import AdminPendingAdminsPanel from "../../components/Dashboard/Admin/AdminPendingAdminsPanel.jsx";
import AdminStatsGrid from "../../components/Dashboard/Admin/AdminStatsGrid.jsx";
import AdminTabs from "../../components/Dashboard/Admin/AdminTabs.jsx";
import AdminUsersPanel from "../../components/Dashboard/Admin/AdminUsersPanel.jsx";
import DashboardHeader from "../../components/Shared/DashboardHeader.jsx";
import AdminService from "../../services/AdminService.js";

function AdminDashboard({ user, onLogout }) {
    const [stats, setStats] = useState(null);
    const [users, setUsers] = useState([]);
    const [admins, setAdmins] = useState([]);
    const [pendingAdmins, setPendingAdmins] = useState([]);
    const [files, setFiles] = useState([]);
    const [activeTab, setActiveTab] = useState("overview");
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");

    const fetchData = useCallback(async () => {
        try {
            const [
                statsResponse,
                usersResponse,
                adminsResponse,
                filesResponse,
            ] = await Promise.all([
                AdminService.getStats(),
                AdminService.getUsers(),
                AdminService.getAdmins(),
                AdminService.getFiles(),
            ]);

            setStats(statsResponse.data);
            setUsers(usersResponse.data);
            setAdmins(adminsResponse.data);
            setFiles(filesResponse.data);

            if (user.root) {
                const pendingResponse = await AdminService.getPendingAdmins();
                setPendingAdmins(pendingResponse.data);
            }
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setLoading(false);
        }
    }, [user.root]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const handleActivateAdmin = async (adminId) => {
        try {
            await AdminService.activateAdmin(adminId);
            void fetchData();
        } catch (error) {
            alert("Error activating admin");
        }
    };

    const handlePromoteToRoot = async (adminId) => {
        if (
            window.confirm(
                "Are you sure you want to promote this admin to root?",
            )
        ) {
            try {
                await AdminService.promoteToRoot(adminId);
                void fetchData();
            } catch (error) {
                alert("Error promoting admin");
            }
        }
    };

    const handleRevokeRoot = async (adminId) => {
        if (
            window.confirm("Are you sure you want to revoke root privileges?")
        ) {
            try {
                await AdminService.revokeRoot(adminId);
                void fetchData();
            } catch (error) {
                alert("Error revoking root");
            }
        }
    };

    const handleDeactivateUser = async (userId) => {
        if (window.confirm("Are you sure you want to deactivate this user?")) {
            try {
                await AdminService.deactivateUser(userId);
                void fetchData();
            } catch (error) {
                alert("Error deactivating user");
            }
        }
    };

    const counts = {
        users: users.length,
        admins: admins.length,
        pendingAdmins: pendingAdmins.length,
        files: files.length,
    };
    const currentUser = { ...user, id: user.id || user._id };
    const panels = {
        overview: <AdminOverview onSelectTab={setActiveTab} />,
        users: (
            <AdminUsersPanel
                users={users}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                isRoot={user.root}
                onDeactivateUser={handleDeactivateUser}
            />
        ),
        admins: (
            <AdminAdminsPanel
                admins={admins}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                currentUser={currentUser}
                onPromoteToRoot={handlePromoteToRoot}
                onRevokeRoot={handleRevokeRoot}
            />
        ),
        pending: (
            <AdminPendingAdminsPanel
                admins={pendingAdmins}
                onActivateAdmin={handleActivateAdmin}
            />
        ),
        files: (
            <AdminFilesPanel
                files={files}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
            />
        ),
    };

    if (loading) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50">
                <div className="mb-4 h-12 w-12 animate-spin rounded-full border-b-2 border-purple-600" />
                <p className="font-medium text-gray-500">
                    Loading admin panel...
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50/50">
            <DashboardHeader user={user} onLogout={onLogout} variant="admin" />
            <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                <AdminStatsGrid stats={stats} />
                <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
                    <AdminTabs
                        activeTab={activeTab}
                        onChange={(tab) => {
                            setActiveTab(tab);
                            setSearchQuery("");
                        }}
                        isRoot={user.root}
                        counts={counts}
                    />
                    <div className="p-4 sm:p-6">
                        {panels[activeTab] || panels.overview}
                    </div>
                </section>
            </main>
        </div>
    );
}

export default AdminDashboard;
