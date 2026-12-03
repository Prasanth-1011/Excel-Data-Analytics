function EmptyState({
    title,
    description,
    icon,
    action,
    iconClass = "bg-slate-100 text-slate-400",
}) {
    return (
        <div className="px-4 py-12 text-center sm:py-16">
            {icon && (
                <div
                    className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full ${iconClass}`}
                    aria-hidden="true"
                >
                    {icon}
                </div>
            )}
            <h3 className="mb-1 text-base font-semibold text-slate-800">
                {title}
            </h3>
            <p className="mx-auto mb-4 max-w-md text-sm text-slate-500">
                {description}
            </p>
            {action}
        </div>
    );
}

export default EmptyState;
