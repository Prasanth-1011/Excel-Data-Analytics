import SearchInput from "./SearchInput.jsx";

function PanelHeader({
    title,
    description,
    searchValue,
    onSearchChange,
    searchPlaceholder,
    tone = "blue",
}) {
    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <div>
                <h2 className="text-xl font-bold text-slate-900">{title}</h2>
                <p className="text-xs text-slate-500">{description}</p>
            </div>
            {onSearchChange && (
                <SearchInput
                    value={searchValue}
                    onChange={onSearchChange}
                    placeholder={searchPlaceholder}
                    tone={tone}
                />
            )}
        </div>
    );
}

export default PanelHeader;
