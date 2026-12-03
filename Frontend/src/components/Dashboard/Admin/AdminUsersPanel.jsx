import PanelHeader from "../../Shared/PanelHeader.jsx";
import ResponsiveTable from "../../Shared/ResponsiveTable.jsx";

function AdminUsersPanel({
    users,
    searchQuery,
    onSearchChange,
    isRoot,
    onDeactivateUser,
}) {
    const filteredUsers = users.filter(
        (user) =>
            user.username?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.email?.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    const columns = [
        {
            key: "user",
            label: "User",
            render: (user) => (
                <div className="flex items-center gap-3 font-semibold text-slate-800">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                        {user.username?.charAt(0).toUpperCase() || "U"}
                    </span>
                    {user.username}
                </div>
            ),
        },
        {
            key: "email",
            label: "Email Address",
            render: (user) => (
                <span className="text-slate-600">{user.email}</span>
            ),
        },
        {
            key: "files",
            label: "Files",
            render: (user) => (
                <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                    {user.filesUploaded || 0} files
                </span>
            ),
        },
        {
            key: "visualizations",
            label: "Visualizations",
            render: (user) => (
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                    {user.visualizationsAccessed || 0} views
                </span>
            ),
        },
        {
            key: "actions",
            label: "Actions",
            headerClassName: "text-right",
            cellClassName: "text-right whitespace-nowrap",
            render: (user) =>
                isRoot && (
                    <button
                        type="button"
                        onClick={() => onDeactivateUser(user._id)}
                        className="rounded-lg border border-rose-200/80 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-100"
                    >
                        Deactivate
                    </button>
                ),
        },
    ];

    return (
        <section className="space-y-4">
            <PanelHeader
                title="Registered Users"
                description="Manage user accounts and view metrics"
                searchValue={searchQuery}
                onSearchChange={onSearchChange}
                searchPlaceholder="Search users..."
                tone="purple"
            />
            <ResponsiveTable
                columns={columns}
                rows={filteredUsers}
                rowKey={(user) => user._id}
            />
        </section>
    );
}

export default AdminUsersPanel;
