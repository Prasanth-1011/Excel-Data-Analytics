const focusClasses = {
    blue: "focus:ring-blue-500",
    purple: "focus:ring-purple-500",
};

function SearchInput({
    value,
    onChange,
    placeholder = "Search...",
    tone = "blue",
}) {
    return (
        <div className="relative w-full max-w-xs">
            <label className="sr-only" htmlFor="dashboard-search">
                {placeholder}
            </label>
            <input
                id="dashboard-search"
                type="text"
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={`w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-sm transition focus:outline-none focus:ring-2 ${focusClasses[tone]}`}
            />
            <svg
                className="absolute left-3 top-2.5 h-4 w-4 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
            </svg>
        </div>
    );
}

export default SearchInput;
