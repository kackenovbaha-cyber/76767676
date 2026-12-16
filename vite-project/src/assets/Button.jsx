export default function Button({
    title,
    variant = "primary",
    disabled = false,
    onClick
}) {
    return (
        <button
            type="button"
            className={`w-full p-[12px] border-0 rounded-[8px] cursor-pointer text-[15px] font-bold transition duration-200 mt-auto disabled:bg-[#e2e8f0] disabled:text-[#94a3b8] disabled:cursor-not-allowed ${variant === "danger" ? "bg-[#dc2626] text-white" : variant === "secondary" ? "bg-[#e2e8f0] text-[#334155]" : "bg-[#2563eb] text-white hover:not-disabled:bg-[#1d4ed8]"}`}
            disabled={disabled}
            onClick={onClick}
        >
            {title}
        </button>
    );
}