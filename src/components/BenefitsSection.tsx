import { LucideIcon } from "lucide-react";

interface Benefit {
    icon: LucideIcon;
    title: string;
    description: string;
    gradient?: string;
}

interface BenefitsSectionProps {
    title: string;
    description: string;
    benefits: Benefit[];
}

const BenefitsSection = ({ title, description, benefits }: BenefitsSectionProps) => {
    return (
        <section className="py-10 bg-gradient-subtle">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl lg:text-5xl font-bold mb-4">{title}</h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        {description}
                    </p>
                </div>

           
            </div>
        </section>
    );
};

export default BenefitsSection;
