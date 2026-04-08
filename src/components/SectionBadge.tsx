import { cn } from "@/lib/utils";

interface SectionBadgeProps {
    text: string;
    className?: string;
}

const SectionBadge = ({ text, className }: SectionBadgeProps) => {
    return (
        <div className={cn("inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/50 border border-amber-200/50 mb-6 animate-fade-in", className)}>
            <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
                {text}
            </span>
        </div>
    );
};

export default SectionBadge;
