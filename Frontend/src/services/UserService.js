import Client from "./Client.js";

const UserService = {
    getStats: () => Client.get("/user/stats"),
    getFiles: () => Client.get("/user/files"),
    incrementVisualization: (payload) =>
        Client.post("/user/increment-visualization", payload),
    incrementDownload: (payload) =>
        Client.post("/user/increment-download", payload),
};

export default UserService;
