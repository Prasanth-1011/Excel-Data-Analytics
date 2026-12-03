import PanelHeader from "../../Shared/PanelHeader.jsx";
import ResponsiveTable from "../../Shared/ResponsiveTable.jsx";

function AdminAdminsPanel({
    admins,
    searchQuery,
    onSearchChange,
    currentUser,
    onPromoteToRoot,
    onRevokeRoot,
}) {
    const filteredAdmins = admins.filter(
        (admin) =>
            admin.username
                ?.toLowerCase()
                .includes(searchQuery.toLowerCase()) ||
            admin.email?.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    const columns = [
        {
            key: "admin",
            label: "Admin",
            render: (admin) => (
                <div className="flex items-center gap-3 font-semibold text-slate-800">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-purple-100 text-xs font-bold text-purple-700">
                        {admin.username?.charAt(0).toUpperCase() || "A"}
                    </span>
                    {admin.username}
                </div>
            ),
        },
        {
            key: "email",
            label: "Email Address",
            render: (admin) => (
                <span className="text-slate-600">{admin.email}</span>
            ),
        },
        {
            key: "status",
            label: "Status",
            render: (admin) => (
                <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                        admin.status === "active"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                    }`}
                >
                    {admin.status}
                </span>
            ),
        },
        {
            key: "role",
            label: "Role Level",
            render: (admin) =>
                admin.root ? (
                    <span className="rounded-full border border-amber-200 bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">
                        Root Admin
                    </span>
                ) : (
                    <span className="text-xs font-medium text-slate-500">
                        Standard Admin
                    </span>
                ),
        },
        {
            key: "actions",
            label: "Actions",
            headerClassName: "text-right",
            cellClassName: "text-right whitespace-nowrap",
            render: (admin) =>
                currentUser.root && admin._id !== currentUser.id ? (
                    admin.root ? (
                        <button
                            type="button"
                            onClick={() => onRevokeRoot(admin._id)}
                            className="rounded-lg bg-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-300"
                        >
                            Revoke Root
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={() => onPromoteToRoot(admin._id)}
                            className="rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-amber-600"
                        >
                            Promote to Root
                        </button>
                    )
                ) : null,
        },
    ];

    return (
        <section className="space-y-4">
            <PanelHeader
                title="Administrator Accounts"
                description="View active administrators and privilege levels"
                searchValue={searchQuery}
                onSearchChange={onSearchChange}
                searchPlaceholder="Search admins..."
                tone="purple"
            />
            <ResponsiveTable
                columns={columns}
                rows={filteredAdmins}
                rowKey={(admin) => admin._id}
            />
        </section>
    );
}

export default AdminAdminsPanel;
