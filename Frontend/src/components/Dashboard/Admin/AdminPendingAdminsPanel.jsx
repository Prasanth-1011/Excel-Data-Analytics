import EmptyState from "../../Shared/EmptyState.jsx";
import ResponsiveTable from "../../Shared/ResponsiveTable.jsx";

function AdminPendingAdminsPanel({ admins, onActivateAdmin }) {
    const columns = [
        {
            key: "username",
            label: "Username",
            render: (admin) => (
                <span className="font-semibold text-slate-800">
                    {admin.username}
                </span>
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
            key: "createdAt",
            label: "Registered Date",
            render: (admin) => (
                <span className="text-xs text-slate-500">
                    {new Date(admin.createdAt).toLocaleDateString()}
                </span>
            ),
        },
        {
            key: "actions",
            label: "Actions",
            headerClassName: "text-right",
            cellClassName: "text-right whitespace-nowrap",
            render: (admin) => (
                <button
                    type="button"
                    onClick={() => onActivateAdmin(admin._id)}
                    className="rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:from-emerald-600 hover:to-teal-700"
                >
                    Activate Account
                </button>
            ),
        },
    ];

    return (
        <section className="space-y-4">
            <div>
                <h2 className="text-xl font-bold text-slate-900">
                    Pending Admin Approvals
                </h2>
                <p className="text-xs text-slate-500">
                    Review newly registered admin accounts waiting for root
                    activation
                </p>
            </div>
            {admins.length === 0 ? (
                <EmptyState
                    title="No pending approvals"
                    description="All registered admin accounts have been reviewed."
                    icon={<span className="text-2xl">✓</span>}
                    iconClass="bg-emerald-50 text-emerald-500"
                />
            ) : (
                <ResponsiveTable
                    columns={columns}
                    rows={admins}
                    rowKey={(admin) => admin._id}
                />
            )}
        </section>
    );
}

export default AdminPendingAdminsPanel;
