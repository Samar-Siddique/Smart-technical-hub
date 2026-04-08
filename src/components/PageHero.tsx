import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface PageHeroProps {
    title: string;
    description: string;
    backLinkText?: string;
    backLinkUrl?: string;
    ctaText?: string;
    ctaLink?: string;
    onCtaClick?: () => void;
}

const PageHero = ({
    title,
    description,
    backLinkText = "Back to Home",
    backLinkUrl = "/",
    ctaText = "Schedule a Consultation",
    ctaLink,
    onCtaClick
}: PageHeroProps) => {
    return (
        <section className="pt-32 pb-20 bg-gradient-to-br from-black to-slate-900 text-white">
            <div className="container mx-auto px-4 lg:px-8">
                <Link
                    to={backLinkUrl}
                    className="inline-flex items-center space-x-2 text-white/80 hover:text-white mb-6 group"
                >
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    <span className="font-medium">{backLinkText}</span>
                </Link>
                <div className="max-w-3xl mx-auto text-center">
                    <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fade-in">
                        {title}
                    </h1>
                    <p className="text-xl text-white/80 mb-8 animate-fade-in">
                        {description}
                    </p>
                    {ctaLink ? (
                        <Button
                            variant="outline"
                            size="xl"
                            className="bg-background hover:bg-background/90 text-foreground hover:text-foreground animate-scale-in"
                            asChild
                        >
                            <Link to={ctaLink}>
                                {ctaText}
                            </Link>
                        </Button>
                    ) : (
                        <Button
                            variant="outline"
                            size="xl"
                            className="bg-background hover:bg-background/90 text-foreground hover:text-foreground animate-scale-in"
                            onClick={onCtaClick}
                        >
                            {ctaText}
                        </Button>
                    )}
                </div>
            </div>
        </section>
    );
};

export default PageHero;
