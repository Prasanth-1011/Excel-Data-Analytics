import StatCard from "../../Shared/StatCard.jsx";

const cards = [
    {
        key: "totalUsers",
        label: "Total Users",
        badge: "Registered",
        iconClass: "bg-blue-50 text-blue-600",
        badgeClass: "bg-blue-50 text-blue-600",
        iconPath:
            "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z",
    },
    {
        key: "totalAdmins",
        label: "Total Admins",
        badge: "Managers",
        iconClass: "bg-purple-50 text-purple-600",
        badgeClass: "bg-purple-50 text-purple-600",
        iconPath:
            "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
    },
    {
        key: "totalFiles",
        label: "Total Files",
        badge: "Uploaded",
        iconClass: "bg-emerald-50 text-emerald-600",
        badgeClass: "bg-emerald-50 text-emerald-600",
        iconPath:
            "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
    },
    {
        key: "pendingAdmins",
        label: "Pending Approvals",
        badge: "Action Required",
        iconClass: "bg-amber-50 text-amber-600",
        badgeClass: "bg-amber-50 text-amber-600",
        iconPath:
            "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
    },
];

function AdminStatsGrid({ stats }) {
    return (
        <section
            aria-label="Platform statistics"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5"
        >
            {cards.map((card) => (
                <StatCard
                    key={card.key}
                    label={card.label}
                    value={stats?.[card.key] || 0}
                    badge={card.badge}
                    iconClass={card.iconClass}
                    badgeClass={card.badgeClass}
                    icon={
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
                                d={card.iconPath}
                            />
                        </svg>
                    }
                />
            ))}
        </section>
    );
}

export default AdminStatsGrid;
