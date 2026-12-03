export function getColumnOptions(columns) {
    return columns.map((column) => ({ value: column, label: column }));
}
