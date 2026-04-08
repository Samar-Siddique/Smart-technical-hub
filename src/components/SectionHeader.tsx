import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import SectionBadge from "./SectionBadge";

interface SectionHeaderProps {
    badge?: string;
    title: string | ReactNode;
    description?: string;
    className?: string;
    titleClassName?: string;
    descriptionClassName?: string;
}

const SectionHeader = ({
    badge,
    title,
    description,
    className,
    titleClassName,
    descriptionClassName
}: SectionHeaderProps) => {
    return (
        <div className={cn("text-center max-w-4xl mx-auto mb-16", className)}>
            {badge && <SectionBadge text={badge} />}

            <h2 className={cn(
                "text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-foreground mb-6",
                titleClassName
            )}>
                {title}
            </h2>

            {description && (
                <p className={cn(
                    "text-lg text-muted-foreground max-w-2xl mx-auto font-medium leading-relaxed",
                    descriptionClassName
                )}>
                    {description}
                </p>
            )}
        </div>
    );
};

export default SectionHeader;
