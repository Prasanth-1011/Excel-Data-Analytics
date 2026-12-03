const tabs = [
    { id: "overview", label: "Overview" },
    { id: "users", label: "Users", countKey: "users" },
    { id: "admins", label: "Admins", countKey: "admins" },
    { id: "pending", label: "Pending Admins", countKey: "pendingAdmins" },
    { id: "files", label: "Files", countKey: "files" },
];

function AdminTabs({
    activeTab,
    onChange,
    isRoot,
    counts,
}) {
    return (
        <div
            role="tablist"
            aria-label="Admin dashboard sections"
            className="flex items-center gap-1 overflow-x-auto border-b border-slate-200/80 bg-slate-50/80 p-2"
        >
            {tabs
                .filter((tab) => tab.id !== "pending" || isRoot)
                .map((tab) => (
                    <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={activeTab === tab.id}
                        onClick={() => onChange(tab.id)}
                        className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                            activeTab === tab.id
                                ? "border border-slate-200/60 bg-white text-purple-700 shadow-sm"
                                : "text-slate-600 hover:bg-white/60 hover:text-slate-900"
                        }`}
                    >
                        {tab.label}
                        {tab.countKey && (
                            <span className="text-slate-500">
                                ({counts[tab.countKey]})
                            </span>
                        )}
                        {tab.id === "pending" &&
                            counts.pendingAdmins > 0 && (
                                <span className="rounded-full bg-amber-500 px-1.5 py-0.5 text-[10px] font-black text-white">
                                    {counts.pendingAdmins}
                                </span>
                            )}
                    </button>
                ))}
        </div>
    );
}

export default AdminTabs;
