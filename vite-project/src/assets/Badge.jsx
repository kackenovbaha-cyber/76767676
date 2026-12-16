export default function Badge({
    title,
    variant = "success"
}) {
    return (
        <span className={`px-[12px] py-[6px] rounded-[6px] text-[13px] w-fit ${variant === "danger" ? "bg-[#fee2e2] text-[#dc2626]" : variant === "warning" ? "bg-[#ffedd5] text-[#ea580c]" : "bg-[#dcfce7] text-[#15803d]"}`}>
            {title}
        </span>
    );
}