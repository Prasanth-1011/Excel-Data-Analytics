import { Link } from "react-router-dom";
import EmptyState from "../../Shared/EmptyState.jsx";
import SearchInput from "../../Shared/SearchInput.jsx";
import ResponsiveTable from "../../Shared/ResponsiveTable.jsx";

function UserFilesPanel({
    files,
    searchQuery,
    onSearchChange,
    onVisualize,
    onDelete,
}) {
    const filteredFiles = files.filter((file) =>
        file.originalName?.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    const columns = [
        {
            key: "filename",
            label: "Filename",
            render: (file) => (
                <div className="flex items-center gap-3 font-semibold text-slate-800">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-sm font-bold text-emerald-600">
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
                                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                        </svg>
                    </span>
                    <span className="max-w-xs truncate">
                        {file.originalName}
                    </span>
                </div>
            ),
        },
        {
            key: "uploadedAt",
            label: "Uploaded Date",
            render: (file) => (
                <span className="whitespace-nowrap text-slate-600">
                    {new Date(file.uploadedAt).toLocaleString(undefined, {
                        dateStyle: "medium",
                        timeStyle: "short",
                    })}
                </span>
            ),
        },
        {
            key: "rows",
            label: "Rows",
            render: (file) => (
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                    {file.parsedData?.length || 0} rows
                </span>
            ),
        },
        {
            key: "actions",
            label: "Actions",
            headerClassName: "text-right",
            cellClassName: "text-right whitespace-nowrap",
            render: (file) => (
                <div className="flex items-center justify-end gap-2">
                    <button
                        type="button"
                        onClick={() => onVisualize(file._id)}
                        className="rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:from-emerald-600 hover:to-teal-700"
                    >
                        Visualize
                    </button>
                    <button
                        type="button"
                        onClick={() => onDelete(file._id)}
                        className="rounded-lg border border-rose-200/80 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-100"
                    >
                        Delete
                    </button>
                </div>
            ),
        },
    ];

    return (
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
            <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div>
                    <h2 className="text-xl font-bold text-slate-900">
                        Your Uploaded Files
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                        Manage datasets and trigger visualizations
                    </p>
                </div>
                <SearchInput
                    value={searchQuery}
                    onChange={onSearchChange}
                    placeholder="Search files..."
                />
            </div>
            {filteredFiles.length === 0 ? (
                <EmptyState
                    title="No files found"
                    description={
                        searchQuery
                            ? "No filenames match your search query."
                            : "Upload an Excel or CSV file to start generating reports."
                    }
                    icon={<span className="text-2xl">+</span>}
                    action={
                        !searchQuery && (
                            <Link
                                to="/upload"
                                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow transition hover:bg-blue-700"
                            >
                                Upload First File
                            </Link>
                        )
                    }
                />
            ) : (
                <ResponsiveTable
                    columns={columns}
                    rows={filteredFiles}
                    rowKey={(file) => file._id}
                />
            )}
        </section>
    );
}

export default UserFilesPanel;
