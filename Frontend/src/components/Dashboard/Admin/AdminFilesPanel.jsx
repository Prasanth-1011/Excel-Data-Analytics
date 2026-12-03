import PanelHeader from "../../Shared/PanelHeader.jsx";
import ResponsiveTable from "../../Shared/ResponsiveTable.jsx";

function AdminFilesPanel({ files, searchQuery, onSearchChange }) {
    const filteredFiles = files.filter(
        (file) =>
            file.originalName
                ?.toLowerCase()
                .includes(searchQuery.toLowerCase()) ||
            file.userId?.username
                ?.toLowerCase()
                .includes(searchQuery.toLowerCase()),
    );

    const columns = [
        {
            key: "filename",
            label: "Filename",
            render: (file) => (
                <span className="max-w-xs truncate font-semibold text-slate-800">
                    {file.originalName}
                </span>
            ),
        },
        {
            key: "owner",
            label: "Uploaded By",
            render: (file) => (
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                    {file.userId?.username || "Unknown"}
                </span>
            ),
        },
        {
            key: "uploadedAt",
            label: "Uploaded Date",
            render: (file) => (
                <span className="whitespace-nowrap text-xs text-slate-600">
                    {new Date(file.uploadedAt).toLocaleString()}
                </span>
            ),
        },
        {
            key: "rows",
            label: "Row Count",
            render: (file) => (
                <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                    {file.parsedData?.length || 0} rows
                </span>
            ),
        },
    ];

    return (
        <section className="space-y-4">
            <PanelHeader
                title="All System Files"
                description="Overview of all uploaded Excel and CSV datasets"
                searchValue={searchQuery}
                onSearchChange={onSearchChange}
                searchPlaceholder="Search files..."
                tone="purple"
            />
            <ResponsiveTable
                columns={columns}
                rows={filteredFiles}
                rowKey={(file) => file._id}
            />
        </section>
    );
}

export default AdminFilesPanel;
