const visualizationTabs = [
    { id: "table", label: "Table" },
    { id: "kPI", label: "KPI" },
    { id: "bar", label: "Bar" },
    { id: "line", label: "Line" },
    { id: "pie", label: "Pie" },
    { id: "scatter", label: "Scatter" },
    { id: "heatmap", label: "Heatmap" },
    { id: "pivot", label: "Pivot" },
    { id: "box", label: "Box" },
    { id: "tree", label: "Tree" },
    { id: "map", label: "Map" },
];

function VisualizationTabs({ activeViz, onChange }) {
    return (
        <div
            role="tablist"
            aria-label="Available visualizations"
            className="flex overflow-x-auto border-b"
        >
            {visualizationTabs.map((tab) => (
                <button
                    key={tab.id}
                    type="button"
                    id={`visualization-tab-${tab.id}`}
                    role="tab"
                    aria-selected={activeViz === tab.id}
                    aria-controls="visualization-panel"
                    onClick={() => onChange(tab.id)}
                    className={`shrink-0 px-4 py-3 text-sm transition ${
                        activeViz === tab.id
                            ? "border-b-2 border-blue-600 text-blue-600"
                            : "text-gray-600 hover:text-blue-600"
                    }`}
                >
                    {tab.label}
                </button>
            ))}
        </div>
    );
}

export default VisualizationTabs;
