function Select({
    label,
    children,
    className = "",
    ...props
}) {
    return (
        <div className="w-full">
            {label && (
                <label className="mb-2 block text-sm font-medium text-slate-300">
                    {label}
                </label>
            )}

            <select className={`w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-blue-500 focus:ring-blue-500/20 ${className}`} {...props}>
                {children}
            </select>
        </div>
    );
}

export default Select;