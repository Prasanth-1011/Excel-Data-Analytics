const overviewCards = [
    {
        tab: "users",
        title: "User Management",
        description:
            "View registered users, total uploads, and account statuses.",
        linkText: "Manage Users",
        tone: "blue",
        iconPath:
            "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z",
    },
    {
        tab: "admins",
        title: "Admin Roles",
        description:
            "Manage administrator privileges and root access controls.",
        linkText: "Manage Admins",
        tone: "purple",
        iconPath:
            "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
    },
    {
        tab: "files",
        title: "System Files",
        description:
            "Monitor uploaded Excel datasets across all user accounts.",
        linkText: "View Files",
        tone: "emerald",
        iconPath:
            "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
    },
];

const tones = {
    blue: {
        icon: "bg-blue-100 text-blue-600",
        link: "text-blue-600",
    },
    purple: {
        icon: "bg-purple-100 text-purple-600",
        link: "text-purple-600",
    },
    emerald: {
        icon: "bg-emerald-100 text-emerald-600",
        link: "text-emerald-600",
    },
};

function AdminOverview({ onSelectTab }) {
    return (
        <div className="space-y-6">
            <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 p-6 text-white shadow-md sm:p-8">
                <div className="relative z-10 max-w-xl">
                    <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                        System Operational
                    </span>
                    <h2 className="mb-2 text-2xl font-extrabold sm:text-3xl">
                        Admin Control Workspace
                    </h2>
                    <p className="mb-2 text-sm leading-relaxed text-slate-300">
                        Manage user accounts, review and approve admin requests,
                        and monitor stored data files across the platform.
                    </p>
                </div>
            </section>

            <section
                aria-label="Admin shortcuts"
                className="grid grid-cols-1 gap-4 md:grid-cols-3 sm:gap-5"
            >
                {overviewCards.map((card) => (
                    <button
                        key={card.tab}
                        type="button"
                        onClick={() => onSelectTab(card.tab)}
                        className="rounded-xl border border-slate-200/80 bg-slate-50 p-5 text-left transition hover:bg-slate-100/60 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                        <span
                            className={`mb-3 flex h-10 w-10 items-center justify-center rounded-lg ${tones[card.tone].icon}`}
                            aria-hidden="true"
                        >
                            <svg
                                className="h-5 w-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d={card.iconPath}
                                />
                            </svg>
                        </span>
                        <span className="mb-1 block text-base font-bold text-slate-800">
                            {card.title}
                        </span>
                        <span className="mb-3 block text-xs text-slate-500">
                            {card.description}
                        </span>
                        <span
                            className={`flex items-center gap-1 text-xs font-semibold ${tones[card.tone].link}`}
                        >
                            {card.linkText} <span aria-hidden="true">→</span>
                        </span>
                    </button>
                ))}
            </section>
        </div>
    );
}

export default AdminOverview;
