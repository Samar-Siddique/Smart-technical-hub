import { LucideIcon, Check, ArrowRight, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface ExpertiseCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
    features: string[];
    buttonText: string;
    buttonLink: string;
    accentColor?: "blue" | "amber";
    className?: string;
}

const ExpertiseCard = ({
    icon: Icon,
    title,
    description,
    features,
    buttonText,
    buttonLink,
    accentColor = "blue",
    className
}: ExpertiseCardProps) => {
    const isBlue = accentColor === "blue";

    // High-Impact Engineering Color Config
    const theme = {
        blue: {
            border: "hover:border-blue-500",
            glow: "group-hover:shadow-[0_0_40px_-10px_rgba(59,130,246,0.3)]",
            iconBox: "bg-blue-500 text-white",
            title: "group-hover:text-blue-600 dark:group-hover:text-blue-400",
            check: "text-blue-500",
            button: "bg-blue-600 hover:bg-blue-700 text-white",
            accentLine: "bg-blue-500"
        },
        amber: {
            border: "hover:border-amber-500",
            glow: "group-hover:shadow-[0_0_40px_-10px_rgba(245,158,11,0.3)]",
            iconBox: "bg-amber-500 text-white",
            title: "group-hover:text-amber-600 dark:group-hover:text-amber-400",
            check: "text-amber-500",
            button: "bg-amber-600 hover:bg-amber-700 text-white",
            accentLine: "bg-amber-500"
        }
    };

    const current = isBlue ? theme.blue : theme.amber;

    return (
        <div className={cn(
            "group relative bg-white dark:bg-[#0f172a] overflow-hidden rounded-xl border-2 border-slate-200 dark:border-slate-800 transition-all duration-300 flex flex-col h-full",
            current.border,
            current.glow,
            className
        )}>
            {/* Engineering Grid Background */}
            <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03] dark:opacity-[0.05] pointer-events-none" />

            {/* Top Accent Line */}
            <div className={cn("absolute top-0 left-0 w-full h-1.5 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500", current.accentLine)} />

            <div className="p-8 pb-0 relative z-10 flex-grow">
                {/* Floating Tech Icon Badge */}
                <div className="flex justify-between items-start mb-6">
                    <div className={cn(
                        "w-14 h-14 rounded-lg flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300",
                        current.iconBox
                    )}>
                        <Icon className="w-7 h-7" strokeWidth={2} />
                    </div>
                    {/* Tech Graphic Element */}
                    <div className="flex gap-1">
                        <div className={cn("w-2 h-2 rounded-full opacity-20 group-hover:opacity-100 transition-opacity", current.accentLine)} />
                        <div className={cn("w-2 h-2 rounded-full opacity-20 group-hover:opacity-60 transition-opacity delay-75", current.accentLine)} />
                        <div className={cn("w-2 h-2 rounded-full opacity-20 group-hover:opacity-30 transition-opacity delay-150", current.accentLine)} />
                    </div>
                </div>

                {/* Bold Typography */}
                <h3 className={cn(
                    "text-2xl lg:text-3xl font-black uppercase tracking-tight text-slate-900 dark:text-white mb-4 transition-colors",
                    current.title
                )}>
                    {title}
                </h3>

                <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed mb-8">
                    {description}
                </p>

                {/* Technical Divider */}
                <div className="w-full h-px bg-slate-200 dark:bg-slate-800 mb-6" />

                {/* Features List */}
                <div className="space-y-3 mb-8">
                    {features.map((item, index) => (
                        <div key={index} className="flex items-start">
                            <Check className={cn("w-5 h-5 flex-shrink-0 mt-0.5 mr-3", current.check)} strokeWidth={3} />
                            <span className="text-slate-700 dark:text-slate-300 font-semibold text-sm">
                                {item}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* High-Impact Action Bar */}
            <Link to={buttonLink} className="mt-auto relative z-10">
                <div className={cn(
                    "py-4 px-8 flex items-center justify-between font-bold text-sm tracking-wider uppercase transition-colors duration-300",
                    "bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800 group-hover:bg-slate-100 dark:group-hover:bg-slate-800"
                )}>
                    <span className="text-slate-900 dark:text-white">{buttonText}</span>
                    <div className={cn(
                        "w-8 h-8 rounded flex items-center justify-center transition-all duration-300 group-hover:translate-x-2",
                        current.button
                    )}>
                        <ChevronRight className="w-5 h-5" />
                    </div>
                </div>
            </Link>
        </div>
    );
};

export default ExpertiseCard;
