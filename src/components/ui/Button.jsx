function Button({ 
    children,
    type = "button",
    varient = "primary",
    className = "",
    ...props
}) {
    const baseStyles = "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60"

    const varients = {
        primary: "bg-blue-500 text-white hover:bg-blue-600",
        secondary: "border border-slate-700 bg-slate-900 text-slate-300 hover:border-blue-500 hover:text-white",
        danger: "bg-red-500 text-white hover:bg-red-600"
    }
    return (
        <button
            type={type}
            className={`${baseStyles} ${varients[varient]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}

export default Button;