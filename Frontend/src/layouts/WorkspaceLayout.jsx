import { useNavigate } from "react-router-dom";

function WorkspaceLayout({ title, children }) {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="bg-white shadow-lg">
                <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-blue-600">
                        {title}
                    </h1>
                    <button
                        onClick={() => navigate("/dashboard")}
                        className="text-blue-500 hover:underline"
                    >
                        Back to Dashboard
                    </button>
                </div>
            </nav>
            {children}
        </div>
    );
}

export default WorkspaceLayout;
