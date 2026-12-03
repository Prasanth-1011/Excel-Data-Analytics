import Client from "./Client.js";

const UploadService = {
    uploadFile: (formData) =>
        Client.post("/upload", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        }),
    getFile: (fileId) => Client.get(`/upload/file/${fileId}`),
    deleteFile: (fileId) => Client.delete(`/upload/file/${fileId}`),
};

export default UploadService;
