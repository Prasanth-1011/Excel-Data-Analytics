function ResponsiveTable({ columns, rows, rowKey }) {
    return (
        <div className="overflow-x-auto">
            <table className="min-w-[640px] w-full border-collapse text-left">
                <thead>
                    <tr className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {columns.map((column) => (
                            <th
                                key={column.key}
                                className={`px-4 py-3.5 sm:px-6 ${column.headerClassName || ""}`}
                            >
                                {column.label}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                    {rows.map((row) => (
                        <tr
                            key={rowKey(row)}
                            className="transition duration-150 hover:bg-slate-50/80"
                        >
                            {columns.map((column) => (
                                <td
                                    key={column.key}
                                    className={`px-4 py-4 sm:px-6 ${column.cellClassName || ""}`}
                                >
                                    {column.render(row)}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ResponsiveTable;
