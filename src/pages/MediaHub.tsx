import { useMemo } from "react";
import { MonitorPlay, GraduationCap } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import ExpertiseCard from "@/components/ExpertiseCard";

const MediaHub = () => {
    return (
        <div className="min-h-screen bg-background">
            <Header />
            <PageHero
                title="Media Hub"
                description="Explore our digital media services and comprehensive training programs designed for the modern creator."
                ctaLink="/contact"
            />
            {/* Expertise Split Section */}
            <section className="py-24 bg-secondary/30">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader
                        title="Our Media Solutions"
                        description="Whether you need professional media services or want to master the skills yourself, we have you covered."
                        className="mb-16"
                    />

                    <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                        <ExpertiseCard
                            icon={MonitorPlay}
                            title="Media Hub Services"
                            description="Professional digital advertising, social media management, and content creation services to boost your brand."
                            features={[
                                'Social Media Management',
                                'Digital Advertising',
                                'Content Creation',
                                'Brand Strategy'
                            ]}
                            buttonText="Explore Media Services"
                            buttonLink="/media-hub-services"
                            accentColor="blue"
                        />

                        <ExpertiseCard
                            icon={GraduationCap}
                            title="Training Programs"
                            description="Master the art of digital media with our expert-led training courses and workshops."
                            features={[
                                'Social Media Marketing',
                                'Video Editing',
                                'Graphic Design',
                                'Digital Strategy'
                            ]}
                            buttonText="Explore Training Programs"
                            buttonLink="/media-hub-training"
                            accentColor="amber"
                        />
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default MediaHub;
