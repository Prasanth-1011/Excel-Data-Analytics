const defaultHighlights = [
    {
        title: "Upload & Analyze",
        description: "Upload Excel files and get instant insights.",
    },
    {
        title: "10 Visualizations",
        description: "Charts, heatmaps, pivot tables & more.",
    },
    {
        title: "Role-Based Dashboards",
        description: "Separate interfaces for users and admins.",
    },
];

function AuthLayout({
    introTitle,
    introDescription,
    highlights = defaultHighlights,
    steps,
    activeStep = 1,
    children,
}) {
    const items = steps || highlights;

    return (
        <div className="flex min-h-screen items-center justify-center p-3 sm:p-4">
            <div className="grid w-full max-w-4xl grid-cols-1 gap-0 overflow-hidden rounded-2xl bg-white shadow-2xl lg:grid-cols-2">
                <aside className="flex flex-col justify-center rounded-t-2xl bg-gradient-to-br from-blue-500 to-purple-600 p-6 text-white sm:p-10 md:p-16 lg:rounded-l-2xl lg:rounded-tr-none">
                    <div className="mb-8">
                        <h1 className="mb-4 text-3xl font-bold md:text-4xl">
                            {introTitle}
                        </h1>
                        <p className="text-md leading-relaxed text-blue-100">
                            {introDescription}
                        </p>
                    </div>

                    <div className="space-y-4">
                        {items.map((item, index) => {
                            const isStep = Boolean(steps);
                            const isActive = index + 1 <= activeStep;

                            return (
                                <div
                                    key={item.title}
                                    className="flex items-start gap-3"
                                >
                                    <div
                                        className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                                            isStep && isActive
                                                ? "bg-white text-blue-600"
                                                : "bg-white/20 text-white"
                                        }`}
                                    >
                                        {index + 1}
                                    </div>
                                    <div>
                                        <h2 className="font-semibold">
                                            {item.title}
                                        </h2>
                                        <p className="text-sm text-blue-100">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </aside>
                <main className="min-w-0 p-6 sm:p-8 md:p-12">{children}</main>
            </div>
        </div>
    );
}

export default AuthLayout;
