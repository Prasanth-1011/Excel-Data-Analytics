import Client from "./Client.js";

const VisualizationService = {
    getStatistics: (payload) =>
        Client.post("/visualizations/statistics", payload),
};

export default VisualizationService;
