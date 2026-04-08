import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface CTASectionProps {
    title: string;
    description: string;
    buttonText: string;
    buttonLink?: string;
    onButtonClick?: () => void;
}

const CTASection = ({
    title,
    description,
    buttonText,
    buttonLink,
    onButtonClick
}: CTASectionProps) => {
    const ButtonComponent = (
        <Button
            size="lg"
            className="bg-gradient-to-r from-amber-400 to-amber-500 text-black font-bold hover:shadow-lg hover:shadow-amber-400/50"
            onClick={onButtonClick}
        >
            {buttonText}
        </Button>
    );

    return (
        <section className="py-10 bg-[#12121b] px-2">
            <div className="relative rounded-3xl border border-white/10 bg-gradient-to-r from-amber-500/20 via-transparent to-blue-500/20 backdrop-blur-sm p-3 md:p-6 text-center">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400/10 to-blue-400/10 rounded-3xl blur-2xl -z-10" />

                <h3 className="text-3xl font-bold text-white mb-4">{title}</h3>
                <p className="text-gray-300 mb-8 max-w-xl mx-auto">
                    {description}
                </p>
                {buttonLink ? (
                    <Link to={buttonLink}>
                        {ButtonComponent}
                    </Link>
                ) : (
                    ButtonComponent
                )}
            </div>
        </section>
    );
};

export default CTASection;
