import Client from "./Client.js";

const AdminService = {
    getStats: () => Client.get("/admin/stats"),
    getUsers: () => Client.get("/admin/users"),
    getAdmins: () => Client.get("/admin/admins"),
    getFiles: () => Client.get("/admin/files"),
    getPendingAdmins: () => Client.get("/admin/pending-admins"),
    activateAdmin: (adminId) => Client.put(`/admin/activate-admin/${adminId}`),
    promoteToRoot: (adminId) => Client.put(`/admin/promote-root/${adminId}`),
    revokeRoot: (adminId) => Client.put(`/admin/revoke-root/${adminId}`),
    deactivateUser: (userId) => Client.delete(`/admin/deactivate-user/${userId}`),
};

export default AdminService;
