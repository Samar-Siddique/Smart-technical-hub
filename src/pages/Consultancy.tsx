import { useMemo, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CourseCard from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { engineeringConsultancyData } from "@/data/engineeringConsultancyData";
import { consultancyBenefits, consultancyStats } from "@/data/consultancyPageData";
import PageHero from "@/components/PageHero";
import StatsSection from "@/components/StatsSection";
import BenefitsSection from "@/components/BenefitsSection";
import CTASection from "@/components/CTASection";
import SearchSection from "@/components/SearchSection";

const Consultancy = () => {
    const allServices = useMemo(() => engineeringConsultancyData, []);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");

    // Extract unique categories
    const categories = useMemo(() => {
        const cats = Array.from(new Set(allServices.map(s => {
            // Categorize services
            if (s.title.toLowerCase().includes('road') || s.title.toLowerCase().includes('infrastructure')) return 'Infrastructure';
            if (s.title.toLowerCase().includes('water') || s.title.toLowerCase().includes('utilities')) return 'Utilities';
            if (s.title.toLowerCase().includes('design') || s.title.toLowerCase().includes('architectural')) return 'Design';
            if (s.title.toLowerCase().includes('structural') || s.title.toLowerCase().includes('calculation')) return 'Structural';
            if (s.title.toLowerCase().includes('landscape') || s.title.toLowerCase().includes('softscape') || s.title.toLowerCase().includes('hardscape')) return 'Landscape';
            return 'Other';
        }))).filter(Boolean);
        return cats;
    }, [allServices]);

    // Filter services based on search query and category
    const services = useMemo(() => {
        return allServices.filter(service => {
            const query = searchQuery.toLowerCase().trim();
            const matchesSearch = !query ||
                service.title.toLowerCase().includes(query) ||
                service.description.toLowerCase().includes(query);

            // Determine service category
            let serviceCategory = 'Other';
            if (service.title.toLowerCase().includes('road') || service.title.toLowerCase().includes('infrastructure')) serviceCategory = 'Infrastructure';
            if (service.title.toLowerCase().includes('water') || service.title.toLowerCase().includes('utilities')) serviceCategory = 'Utilities';
            if (service.title.toLowerCase().includes('design') || service.title.toLowerCase().includes('architectural')) serviceCategory = 'Design';
            if (service.title.toLowerCase().includes('structural') || service.title.toLowerCase().includes('calculation')) serviceCategory = 'Structural';
            if (service.title.toLowerCase().includes('landscape') || service.title.toLowerCase().includes('softscape') || service.title.toLowerCase().includes('hardscape')) serviceCategory = 'Landscape';

            const matchesCategory = selectedCategory === "all" || serviceCategory === selectedCategory;

            return matchesSearch && matchesCategory;
        });
    }, [searchQuery, selectedCategory, allServices]);

    return (
        <div className="min-h-screen bg-background">
            <Header />

            <PageHero
                title="Engineering Consultancy"
                description="Professional engineering consultancy services for infrastructure, utilities, structural design, and landscape projects across UAE and Saudi Arabia"
                ctaLink="/contact"
            />

            <StatsSection stats={consultancyStats} />

            {/* Services Section with Search and Filters */}
            <div className="bg-background">
                <SearchSection
                    title="Our Engineering Services"
                    description="Explore our comprehensive range of engineering consultancy services tailored to your project needs"
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    resultCount={services.length}
                    totalCount={allServices.length}
                    itemName="consultancy services"
                    categories={categories}
                    selectedCategory={selectedCategory}
                    onCategoryChange={setSelectedCategory}
                >
                    <div className="container mx-auto px-4 lg:px-8 pb-24 -mt-8">
                        {/* Filtered Results */}
                        {services.length > 0 ? (
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {services.map((service) => (
                                    <CourseCard key={service.id} {...service} basePath="engineering-consultancy" />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16">
                                <p className="text-xl text-muted-foreground mb-4">No consultancy services found matching your criteria.</p>
                                <Button
                                    variant="outline"
                                    onClick={() => {
                                        setSearchQuery("");
                                        setSelectedCategory("all");
                                    }}
                                >
                                    Clear Filters
                                </Button>
                            </div>
                        )}
                    </div>
                </SearchSection>
            </div>

            <BenefitsSection
                title="Why Choose Our Engineering Consultancy?"
                description="We deliver excellence through expertise, innovation, and commitment to your project success"
                benefits={consultancyBenefits}
            />

            <CTASection
                title="Ready to Start Your Project?"
                description="Get a free consultation with our expert engineering team to discuss your project requirements and receive a detailed proposal."
                buttonText="Schedule Consultation"
                buttonLink="/contact"
            />

            <Footer />
        </div>
    );
};

export default Consultancy;