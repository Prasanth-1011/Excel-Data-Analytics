function DataPreviewTable({ data, columns }) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full border-collapse">
                <thead>
                    <tr className="bg-gray-100">
                        {columns.map((column) => (
                            <th
                                key={column}
                                scope="col"
                                className="border p-2 text-left"
                            >
                                {column}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.slice(0, 100).map((row, rowIndex) => (
                        <tr
                            key={row._id || rowIndex}
                            className="hover:bg-gray-50"
                        >
                            {columns.map((column) => (
                                <td key={column} className="border p-2">
                                    {row[column]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default DataPreviewTable;
