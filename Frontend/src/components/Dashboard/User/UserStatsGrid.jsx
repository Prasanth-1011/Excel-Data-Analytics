import StatCard from "../../Shared/StatCard.jsx";

const cards = [
    {
        key: "filesUploaded",
        label: "Files Uploaded",
        badge: "Active",
        iconClass: "bg-blue-50 text-blue-600",
        badgeClass: "bg-emerald-50 text-emerald-600",
        iconPath:
            "M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12",
    },
    {
        key: "visualizationsAccessed",
        label: "Visualizations",
        badge: "Generated",
        iconClass: "bg-emerald-50 text-emerald-600",
        badgeClass: "bg-blue-50 text-blue-600",
        iconPath:
            "M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z",
    },
    {
        key: "chartsDownloaded",
        label: "Charts Downloaded",
        badge: "Exports",
        iconClass: "bg-purple-50 text-purple-600",
        badgeClass: "bg-purple-50 text-purple-600",
        iconPath:
            "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4",
    },
    {
        key: "totalFiles",
        label: "Total Storage",
        badge: "Files",
        iconClass: "bg-amber-50 text-amber-600",
        badgeClass: "bg-amber-50 text-amber-600",
        iconPath:
            "M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4",
    },
];

function UserStatsGrid({ stats }) {
    return (
        <section
            aria-label="Your activity statistics"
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

export default UserStatsGrid;
