function StatCard({ label, value, badge, icon, iconClass, badgeClass }) {
    return (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:shadow-md sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {label}
                </span>
                <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconClass}`}
                >
                    {icon}
                </div>
            </div>
            <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-3xl font-extrabold text-slate-900">
                    {value}
                </span>
                <span
                    className={`rounded-full px-2 py-0.5 text-xs font-semibold ${badgeClass}`}
                >
                    {badge}
                </span>
            </div>
        </div>
    );
}

export default StatCard;
