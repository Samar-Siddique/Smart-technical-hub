import { LucideIcon, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface ProgramCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
    link: string;
    className?: string;
}

const ProgramCard = ({
    title,
    description,
    icon: Icon,
    link,
    className
}: ProgramCardProps) => {
    return (
        <div
            className={cn(
                "group relative bg-card dark:bg-card/50 rounded-[2rem] p-8 border border-border/50 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-15px_rgba(251,191,36,0.2)] hover:border-amber-200 dark:hover:border-amber-500/30 transition-all duration-500 hover:-translate-y-2 flex flex-col h-full",
                className
            )}
        >
            {/* Card Hover Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-50/30 dark:from-amber-900/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2rem]" />

            <div className="relative z-10 flex flex-col h-full">
                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center mb-8 group-hover:bg-amber-500 transition-colors duration-500 shadow-sm group-hover:shadow-amber-200">
                    <Icon className="w-8 h-8 text-amber-600 dark:text-amber-400 group-hover:text-white transition-colors duration-500" strokeWidth={2} />
                </div>

                <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors duration-300 line-clamp-2">
                    {title}
                </h3>

                <p className="text-muted-foreground mb-8 flex-grow leading-relaxed line-clamp-3">
                    {description}
                </p>

                <Link to={link} className="mt-auto">
                    <div className="group/btn flex items-center justify-between w-full p-4 rounded-xl bg-secondary/50 border border-border/50 group-hover:bg-amber-500 group-hover:border-amber-500 transition-all duration-300">
                        <span className="font-bold text-foreground group-hover:text-white transition-colors">Learn More</span>
                        <div className="w-8 h-8 rounded-lg bg-background flex items-center justify-center group-hover:bg-white/20 transition-colors">
                            <ArrowRight className="w-4 h-4 text-amber-500 group-hover:text-white transition-colors" />
                        </div>
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default ProgramCard;
