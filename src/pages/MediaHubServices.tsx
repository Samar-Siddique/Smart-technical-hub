import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Terminal, X, ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogClose,
} from "@/components/ui/dialog";
import { mediaServices } from "@/data/mediaHubData";

const MediaHubServices = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <div className="min-h-screen bg-background font-sans selection:bg-primary/30">
            <Header />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                {/* Tech Background Grid */}
                <div className="absolute inset-0 z-0 opacity-[0.03] text-foreground"
                    style={{
                        backgroundImage: 'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)',
                        backgroundSize: '40px 40px'
                    }}>
                </div>

                {/* Floating Code Elements */}
                <div className="absolute top-20 right-10 opacity-10 hidden lg:block font-mono text-sm">
                    <div className="text-primary">{'<Stream>'}</div>
                    <div className="pl-4">{'status: "active"'}</div>
                    <div className="pl-4">{'bandwidth: "unlimited"'}</div>
                    <div className="text-primary">{'</Stream>'}</div>
                </div>

                <div className="container mx-auto px-4 lg:px-8 relative z-10">
                    <div className="absolute top-8 left-4 lg:left-8 z-20">
                        <Link to="/media-hub">
                            <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-primary pl-0 hover:bg-transparent">
                                <ArrowLeft size={20} />
                                <span className="text-lg">Back</span>
                            </Button>
                        </Link>
                    </div>

                    <div className={`max-w-4xl mx-auto text-center transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-8 border border-primary/20">
                            <Terminal size={16} />
                            <span className="text-sm font-medium font-mono">BROADCAST // ON_AIR</span>
                        </div>

                        <h1 className="text-5xl lg:text-7xl font-bold mb-8 tracking-tight">
                            Media <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Hub</span>
                        </h1>

                        <p className="text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                            Explore our latest updates, insights, and stories from the field.
                        </p>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-20 bg-background">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {mediaServices.map((service) => (
                            <div
                                key={service.id}
                                className="group relative overflow-hidden rounded-2xl bg-card border border-border/40 hover:border-primary/50 transition-all duration-300 shadow-sm hover:shadow-xl h-full flex flex-col"
                            >
                                {/* Image Overlay */}
                                <div className="h-48 overflow-hidden relative">
                                    <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-10" />
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                                    />
                                </div>

                                <div className="p-6 relative z-20 -mt-12 flex-grow flex flex-col">
                                    <div className="bg-background/90 backdrop-blur-sm p-4 rounded-xl border border-border/50 shadow-sm mb-6">
                                        <h3 className="text-xl font-bold text-foreground dark:bg-clip-text dark:text-transparent dark:bg-gradient-to-r dark:from-primary dark:to-accent">
                                            {service.title}
                                        </h3>
                                    </div>

                                    <ul className="space-y-3 flex-grow">
                                        {service.items.slice(0, 5).map((item, index) => (
                                            <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground group/item hover:text-foreground transition-colors">
                                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/50 group-hover/item:bg-primary transition-colors flex-shrink-0" />
                                                <span className="line-clamp-1">{item}</span>
                                            </li>
                                        ))}
                                        {service.items.length > 5 && (
                                            <li className="pt-2 text-xs font-medium text-muted-foreground/80 pl-3.5">
                                                +{service.items.length - 5} more features
                                            </li>
                                        )}
                                    </ul>

                                    <div className="mt-8 pt-4 border-t border-border/50 flex justify-between items-center">
                                        <span className="text-xs font-mono text-muted-foreground">SERVICE_ID: {service.id.toUpperCase()}</span>

                                        <Dialog>
                                            <DialogTrigger asChild>
                                                <button className="text-sm font-medium text-primary hover:text-accent transition-colors flex items-center gap-1">
                                                    Learn more <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                                                </button>
                                            </DialogTrigger>
                                            <DialogContent className="w-[95vw] max-w-2xl max-h-[90vh] overflow-y-auto p-0 border-none bg-transparent shadow-none [&>button]:hidden">
                                                <div className="bg-background rounded-2xl border border-border/50 shadow-2xl overflow-hidden flex flex-col relative">
                                                    {/* Hero Image Section */}
                                                    <div className="relative h-48 sm:h-64 w-full flex-shrink-0">
                                                        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
                                                        <img
                                                            src={service.image}
                                                            alt={service.title}
                                                            className="w-full h-full object-cover"
                                                        />
                                                        <div className="absolute top-4 left-4 z-20">
                                                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-background/80 backdrop-blur-md text-foreground text-xs font-semibold border border-white/20 shadow-sm">
                                                                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                                                SERVICE_ID: {service.id.toUpperCase()}
                                                            </div>
                                                        </div>

                                                        {/* Custom Close Button */}
                                                        <DialogClose asChild>
                                                            <button
                                                                className="absolute top-4 right-4 z-50 text-white/90 hover:text-white hover:bg-white/20 rounded-full p-2 transition-all hover:rotate-90 duration-300 backdrop-blur-sm bg-black/20 border border-white/10 shadow-lg"
                                                                aria-label="Close"
                                                            >
                                                                <X className="w-5 h-5" />
                                                            </button>
                                                        </DialogClose>
                                                    </div>

                                                    <div className="p-6 sm:p-8 flex flex-col gap-6">
                                                        <DialogHeader className="space-y-4 text-left">
                                                            <div className="space-y-2">
                                                                <DialogTitle className="text-2xl sm:text-3xl font-bold text-foreground leading-tight tracking-tight">
                                                                    {service.title}
                                                                </DialogTitle>
                                                                <DialogDescription className="text-base text-muted-foreground leading-relaxed">
                                                                    Comprehensive breakdown of our {service.title} services. Designed to help you scale and succeed.
                                                                </DialogDescription>
                                                            </div>
                                                        </DialogHeader>

                                                        <div className="space-y-4">
                                                            <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                                                                <Terminal className="w-4 h-4 text-primary" />
                                                                What's Included
                                                            </h4>

                                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                                {service.items.map((item, idx) => (
                                                                    <div key={idx} className="group flex items-start gap-3 p-3 rounded-xl bg-secondary/20 hover:bg-secondary/40 border border-transparent hover:border-primary/20 transition-all duration-200">
                                                                        <div className="mt-1 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                                                                            <div className="w-2 h-2 rounded-full bg-primary" />
                                                                        </div>
                                                                        <span className="text-sm font-medium text-foreground/90 leading-tight pt-0.5">{item}</span>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>

                                                        <div className="pt-4 mt-2 border-t border-border/50 flex flex-col sm:flex-row gap-3 justify-end items-center">
                                                            <Link to="/contact" className="w-full sm:w-auto">
                                                                <Button className="w-full gap-2 group">
                                                                    Get Started
                                                                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                                                                </Button>
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </div>
                                            </DialogContent>
                                        </Dialog>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default MediaHubServices;
