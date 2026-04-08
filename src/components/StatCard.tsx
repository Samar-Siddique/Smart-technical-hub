import { LucideIcon } from "lucide-react";
import CountUp from "./CountUp";
import { cn } from "@/lib/utils";

interface StatCardProps {
    icon: LucideIcon;
    value: string;
    numericValue: number;
    suffix?: string;
    decimals?: number;
    label: string;
    detail: string;
    className?: string;
}

const StatCard = ({
    icon: Icon,
    value,
    numericValue,
    suffix,
    decimals,
    label,
    detail,
    className
}: StatCardProps) => {
    return (
        <div
            className={cn(
                "group relative bg-card dark:bg-card/50 rounded-3xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(251,191,36,0.3)] border border-border/50",
                className
            )}
        >
            {/* Gradient Border Effect on Hover */}
            <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-amber-100 dark:group-hover:border-amber-500/30 transition-colors duration-300 pointer-events-none" />

            {/* Soft Inner Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-50/50 dark:from-amber-900/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />

            <div className="relative z-10 flex flex-col items-center text-center">
                {/* Icon with Gold Ring */}
                <div className="mb-5 relative">
                    <div className="absolute inset-0 bg-amber-100 dark:bg-amber-900/20 rounded-2xl rotate-6 transition-transform duration-300 group-hover:rotate-12" />
                    <div className="relative w-16 h-16 bg-card dark:bg-card border-2 border-amber-100 dark:border-amber-900/30 rounded-2xl shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-7 h-7 text-amber-500 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors" strokeWidth={2} />
                    </div>
                </div>

                {/* Value */}
                <div className="text-4xl lg:text-5xl font-black text-foreground mb-2 tracking-tight">
                    <CountUp value={value} />
                </div>

                {/* Label */}
                <div className="text-xs font-bold uppercase tracking-[0.15em] text-amber-600 dark:text-amber-500 mb-3">
                    {label}
                </div>

                {/* Detail */}
                <p className="text-sm text-muted-foreground font-medium leading-relaxed group-hover:text-foreground transition-colors line-clamp-2">
                    {detail}
                </p>
            </div>
        </div>
    );
};

export default StatCard;
