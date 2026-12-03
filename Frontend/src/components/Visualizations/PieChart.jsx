import React, { useState, useMemo } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import Select from "react-select";
import { getColumnOptions } from "../../utils/visualizationUtils.js";

const COLORS = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#A569BD",
    "#5DADE2",
    "#F1948A",
    "#52BE80",
    "#D35400",
    "#7F8C8D",
];

/**
 * Universal Pie Chart visualization
 * Works with any Excel / CSV dataset with automatic numeric detection and cleaning
 */
function PieChartViz({ data, columns, onDownload }) {
    const [labelColumn, setLabelColumn] = useState(columns[0]);
    const [valueColumn, setValueColumn] = useState(columns[1] || columns[0]);
    const [filterColumn, setFilterColumn] = useState(null);
    const [filterValues, setFilterValues] = useState([]);

    // Build dropdown options for all columns
    const columnOptions = getColumnOptions(columns);

    /**
     * 🔹 Step 1: Filter data if a filter is applied
     */
    const filteredData = useMemo(() => {
        if (!filterColumn || filterValues.length === 0) return data;
        return data.filter((row) => filterValues.includes(row[filterColumn]));
    }, [data, filterColumn, filterValues]);

    /**
     * 🔹 Step 2: Safely parse numeric values from Excel-like data
     * Handles $, commas, %, empty strings, and other symbols
     */
    const parseNumber = (val) => {
        if (val == null) return NaN;
        // Remove everything except digits, dot, minus
        const cleaned = String(val).replace(/[^0-9.-]+/g, "");
        const parsed = parseFloat(cleaned);
        return isNaN(parsed) ? NaN : parsed;
    };

    /**
     * 🔹 Step 3: Aggregate values by label column
     */
    const chartData = useMemo(() => {
        if (!labelColumn || !valueColumn) return [];

        const grouped = {};
        filteredData.forEach((row) => {
            const key = row[labelColumn] ?? "Unknown";
            const val = parseNumber(row[valueColumn]);
            if (!isNaN(val)) {
                grouped[key] = (grouped[key] || 0) + val;
            }
        });

        const result = Object.entries(grouped).map(([name, value]) => ({
            name,
            value,
        }));

        return result.length > 0 ? result : [];
    }, [filteredData, labelColumn, valueColumn]);

    /**
     * 🔹 Step 4: Extract unique filter options
     */
    const filterValueOptions = useMemo(() => {
        if (!filterColumn) return [];
        const unique = [...new Set(data.map((row) => row[filterColumn]))];
        return unique.map((val) => ({ value: val, label: String(val) }));
    }, [data, filterColumn]);

    return (
        <div className="min-w-0">
            {/* Column Selectors */}
            <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                    <label
                        htmlFor="pie-label-column"
                        className="mb-1 block text-sm font-medium text-slate-700"
                    >
                        Label Column
                    </label>
                    <Select
                        inputId="pie-label-column"
                        options={columnOptions}
                        value={
                            labelColumn
                                ? { value: labelColumn, label: labelColumn }
                                : null
                        }
                        onChange={(selected) => setLabelColumn(selected?.value)}
                    />
                </div>
                <div className="min-w-0">
                    <label
                        htmlFor="pie-value-column"
                        className="mb-1 block text-sm font-medium text-slate-700"
                    >
                        Value Column
                    </label>
                    <Select
                        inputId="pie-value-column"
                        options={columnOptions}
                        value={
                            valueColumn
                                ? { value: valueColumn, label: valueColumn }
                                : null
                        }
                        onChange={(selected) => setValueColumn(selected?.value)}
                    />
                </div>
            </div>

            {/* Filter Section */}
            <div
                className={`mb-5 grid grid-cols-1 gap-4 ${filterColumn ? "sm:grid-cols-2" : ""
                    }`}
            >
                <div className="min-w-0">
                    <label
                        htmlFor="pie-filter-column"
                        className="mb-1 block text-sm font-medium text-slate-700"
                    >
                        Filter by Column
                    </label>
                    <Select
                        inputId="pie-filter-column"
                        options={[
                            { value: null, label: "None" },
                            ...columnOptions,
                        ]}
                        value={
                            filterColumn
                                ? {
                                    value: filterColumn,
                                    label: filterColumn,
                                }
                                : { value: null, label: "None" }
                        }
                        onChange={(selected) => {
                            setFilterColumn(selected?.value || null);
                            setFilterValues([]);
                        }}
                    />
                </div>

                {filterColumn && (
                    <div className="min-w-0">
                        <label
                            htmlFor="pie-filter-values"
                            className="mb-1 block text-sm font-medium text-slate-700"
                        >
                            Filter Values
                        </label>
                        <Select
                            inputId="pie-filter-values"
                            options={filterValueOptions}
                            isMulti
                            value={filterValues.map((val) => ({
                                value: val,
                                label: String(val),
                            }))}
                            onChange={(selected) =>
                                setFilterValues(
                                    (selected || []).map((opt) => opt.value),
                                )
                            }
                        />
                    </div>
                )}
            </div>

            {/* Chart Section */}
            {chartData.length > 0 ? (
                <>
                    <div className="h-72 min-w-0 w-full sm:h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={chartData}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius="78%"
                                >
                                    {chartData.map((entry, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={COLORS[index % COLORS.length]}
                                        />
                                    ))}
                                </Pie>
                                <Tooltip
                                    formatter={(value) =>
                                        value.toLocaleString()
                                    }
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <ul
                        aria-label="Pie chart category colors"
                        className="mt-4 grid max-h-44 grid-cols-2 gap-x-4 gap-y-2 overflow-y-auto rounded-lg bg-slate-50 p-3 text-sm sm:grid-cols-3 lg:grid-cols-4"
                    >
                        {chartData.map((entry, index) => (
                            <li
                                key={entry.name}
                                className="flex min-w-0 items-center justify-center gap-2"
                                title={String(entry.name)}
                            >
                                <span
                                    className="h-3 w-3 shrink-0 rounded-sm"
                                    style={{
                                        backgroundColor:
                                            COLORS[index % COLORS.length],
                                    }}
                                    aria-hidden="true"
                                />
                                <span className="truncate text-slate-700">
                                    {entry.name}
                                </span>
                            </li>
                        ))}
                    </ul>
                </>
            ) : (
                <p className="text-center text-gray-500">
                    No numeric data found. Try selecting a different value
                    column.
                </p>
            )}

            {/* Download Button */}
            {onDownload && (
                <button
                    onClick={() => onDownload(chartData)}
                    className="mt-5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                >
                    Download Chart Data
                </button>
            )}
        </div>
    );
}

export default PieChartViz;
