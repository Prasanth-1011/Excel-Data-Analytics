function PasswordField({
    label,
    name,
    value,
    onChange,
    visible = false,
    onToggle,
    placeholder,
    required = false,
    labelAccessory,
    inputClassName = "w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm transition focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500",
}) {
    return (
        <div>
            <div className="mb-1 flex items-center justify-between gap-2">
                <label
                    htmlFor={name}
                    className="block text-sm font-semibold text-gray-700"
                >
                    {label}
                </label>
                {labelAccessory}
            </div>
            <div className="relative">
                <input
                    id={name}
                    type={visible ? "text" : "password"}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    required={required}
                    className={inputClassName}
                />
                {onToggle && (
                    <button
                        type="button"
                        onClick={onToggle}
                        aria-label={visible ? "Hide password" : "Show password"}
                        aria-pressed={visible}
                        className="absolute inset-y-0 right-3 flex items-center"
                    >
                        <svg
                            className="h-5 w-5 text-gray-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            {visible ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M12 3C7 3 3.1 6.3 2 9c1 2.7 5 6 10 6s9-3.3 10-6c-1-2.7-5-6-10-6zM12 14c-2.7 0-5-2.3-5-5s2.3-5 5-5 5 2.3 5 5-2.3 5-5 5z"
                                />
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M1 12s3-7 11-7 11 7 11 7-3 7-11 7-11-7-11-7z"
                                />
                            )}
                        </svg>
                    </button>
                )}
            </div>
        </div>
    );
}

export default PasswordField;
