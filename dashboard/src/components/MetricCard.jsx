function MetricCard({ title, value, sub, accent }) {
    // accent: "green" | "red" | "blue" | "purple" | "amber"
    const accentMap = {
        green:  { text: "text-[#10b981]", bg: "bg-[#10b981]/10", border: "border-[#10b981]/20", dot: "bg-[#10b981]" },
        red:    { text: "text-[#f43f5e]", bg: "bg-[#f43f5e]/10", border: "border-[#f43f5e]/20", dot: "bg-[#f43f5e]" },
        blue:   { text: "text-[#38bdf8]", bg: "bg-[#38bdf8]/10", border: "border-[#38bdf8]/20", dot: "bg-[#38bdf8]" },
        purple: { text: "text-[#a855f7]", bg: "bg-[#a855f7]/10", border: "border-[#a855f7]/20", dot: "bg-[#a855f7]" },
        amber:  { text: "text-[#f59e0b]", bg: "bg-[#f59e0b]/10", border: "border-[#f59e0b]/20", dot: "bg-[#f59e0b]" },
    };
    const colors = accentMap[accent] ?? accentMap.blue;

    return (
        <div className="group relative bg-[#12151c] border border-[#1e2433] hover:border-[#2a3147] rounded-2xl p-5 flex-1 min-w-[140px] transition-all duration-200 overflow-hidden">
            {/* Subtle glow blob */}
            <div className={`absolute -top-6 -right-6 w-20 h-20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${colors.bg}`} />

            <p className="text-[#4a5568] text-xs font-mono uppercase tracking-widest mb-3">{title}</p>
            <p className={`font-bold font-mono text-2xl leading-none ${colors.text}`}>{value}</p>
            {sub && <p className="text-[#4a5568] text-xs font-mono mt-2">{sub}</p>}
        </div>
    );
}

export default MetricCard;