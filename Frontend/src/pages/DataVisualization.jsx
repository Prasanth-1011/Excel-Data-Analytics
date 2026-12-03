import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import BarChart from "../components/Visualizations/BarChart.jsx";
import BoxPlot from "../components/Visualizations/BoxPlot.jsx";
import ChoroplethMap from "../components/Visualizations/Choropleth.jsx";
import DataPreviewTable from "../components/Visualizations/DataPreviewTable.jsx";
import DecompositionTree from "../components/Visualizations/Decomposition.jsx";
import Heatmap from "../components/Visualizations/Heatmap.jsx";
import KPIDashboard from "../components/Visualizations/KPIDashboard.jsx";
import LineChart from "../components/Visualizations/LineChart.jsx";
import PieChart from "../components/Visualizations/PieChart.jsx";
import PivotTable from "../components/Visualizations/PivotTable.jsx";
import ScatterPlot from "../components/Visualizations/ScatterPlot.jsx";
import VisualizationTabs from "../components/Visualizations/VisualizationTabs.jsx";
import WorkspaceLayout from "../layouts/WorkspaceLayout.jsx";
import UploadService from "../services/UploadService.js";
import UserService from "../services/UserService.js";

const visualizationRegistry = {
    kPI: KPIDashboard,
    bar: BarChart,
    line: LineChart,
    pie: PieChart,
    scatter: ScatterPlot,
    heatmap: Heatmap,
    pivot: PivotTable,
    box: BoxPlot,
    tree: DecompositionTree,
    map: ChoroplethMap,
};

function DataVisualization() {
    const { fileId } = useParams();
    const navigate = useNavigate();
    const [fileData, setFileData] = useState(null);
    const [parsedData, setParsedData] = useState([]);
    const [activeViz, setActiveViz] = useState("table");
    const [loading, setLoading] = useState(true);

    const fetchFileData = useCallback(async () => {
        try {
            const response = await UploadService.getFile(fileId);
            setFileData(response.data);
            setParsedData(response.data.parsedData || []);

            await UserService.incrementVisualization({
                visualizationType: "file_view",
            });
        } catch (error) {
            console.error("Error fetching file:", error);
            alert("Error loading file");
            navigate("/dashboard");
        } finally {
            setLoading(false);
        }
    }, [fileId, navigate]);

    useEffect(() => {
        fetchFileData();
    }, [fetchFileData]);

    const handleDownload = async (chartType) => {
        await UserService.incrementDownload({ chartType });
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                Loading...
            </div>
        );
    }

    const columns = parsedData.length > 0 ? Object.keys(parsedData[0]) : [];
    const ActiveVisualization = visualizationRegistry[activeViz];

    return (
        <WorkspaceLayout title="Data Visualization">
            <main className="mx-auto max-w-7xl p-4 sm:p-6">
                <section className="mb-6 rounded-lg bg-white p-4 shadow">
                    <h2 className="mb-2 break-words text-xl font-bold">
                        {fileData?.originalName}
                    </h2>
                    <p className="text-gray-600">
                        Rows: {parsedData.length} | Columns: {columns.length}
                    </p>
                </section>

                <section className="mb-6 overflow-hidden rounded-lg bg-white shadow">
                    <VisualizationTabs
                        activeViz={activeViz}
                        onChange={setActiveViz}
                    />
                    <div
                        id="visualization-panel"
                        aria-labelledby={`visualization-tab-${activeViz}`}
                        className="p-4 sm:p-6"
                        role="tabpanel"
                    >
                        {activeViz === "table" ? (
                            <DataPreviewTable
                                data={parsedData}
                                columns={columns}
                            />
                        ) : (
                            <ActiveVisualization
                                data={parsedData}
                                columns={columns}
                                onDownload={handleDownload}
                            />
                        )}
                    </div>
                </section>
            </main>
        </WorkspaceLayout>
    );
}

export default DataVisualization;
