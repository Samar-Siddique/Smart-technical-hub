import { useMemo, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CourseCard from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { itServicesData } from "@/data/itServicesData";
import { itServicesBenefits, itServicesStats } from "@/data/itServicesPageData";
import PageHero from "@/components/PageHero";
import StatsSection from "@/components/StatsSection";
import BenefitsSection from "@/components/BenefitsSection";
import CTASection from "@/components/CTASection";
import SearchSection from "@/components/SearchSection";

const ITTraining = () => {
    const allCourses = useMemo(() => itServicesData, []);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [selectedLevel, setSelectedLevel] = useState("all");

    // Extract unique values
    const categories = useMemo(() => Array.from(new Set(allCourses.map(c => c.category))).filter(Boolean), [allCourses]);
    const levels = useMemo(() => Array.from(new Set(allCourses.map(c => c.level))).filter(Boolean), [allCourses]);

    // Filter courses based on search query and filters
    const courses = useMemo(() => {
        return allCourses.filter(course => {
            const query = searchQuery.toLowerCase().trim();
            const matchesSearch = !query ||
                course.title.toLowerCase().includes(query) ||
                course.description.toLowerCase().includes(query) ||
                course.instructor.toLowerCase().includes(query);

            const matchesCategory = selectedCategory === "all" || course.category === selectedCategory;
            const matchesLevel = selectedLevel === "all" || course.level === selectedLevel;

            return matchesSearch && matchesCategory && matchesLevel;
        });
    }, [searchQuery, selectedCategory, selectedLevel, allCourses]);

    return (
        <div className="min-h-screen bg-background">
            <Header />

            <PageHero
                title="IT Training Programs"
                description="Master modern web development technologies and build production-ready applications with our comprehensive IT training programs"
                ctaLink="/contact"
                backLinkText="Back"
                backLinkUrl="/it-services"
            />



            <StatsSection stats={itServicesStats} />

            {/* Courses Section with Search and Filters */}
            <div className="bg-background">
                <SearchSection
                    title="Our IT Training Courses"
                    description="Choose the course that best fits your learning goals and career aspirations in web development and IT"
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    resultCount={courses.length}
                    totalCount={allCourses.length}
                    itemName="IT training courses"
                    categories={categories}
                    selectedCategory={selectedCategory}
                    onCategoryChange={setSelectedCategory}
                    secondFilterLabel="Level"
                    secondFilterOptions={levels}
                    selectedSecondFilter={selectedLevel}
                    onSecondFilterChange={setSelectedLevel}
                >
                    <div className="container mx-auto px-4 lg:px-8 pb-24 -mt-8">
                        {/* Filtered Results */}
                        {courses.length > 0 ? (
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {courses.map((course) => (
                                    <CourseCard key={course.id} {...course} basePath="it-services" />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16">
                                <p className="text-xl text-muted-foreground mb-4">No IT training courses found matching your criteria.</p>
                                <Button
                                    variant="outline"
                                    onClick={() => {
                                        setSearchQuery("");
                                        setSelectedCategory("all");
                                        setSelectedLevel("all");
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
                title="Why Choose Our IT Training Programs?"
                description="We're committed to your success with comprehensive support and cutting-edge web development training"
                benefits={itServicesBenefits}
            />

            <CTASection
                title="Ready to Start Your Web Development Journey?"
                description="Get a free consultation with our expert team to discuss your learning goals and find the perfect IT training program."
                buttonText="Schedule Consultation"
                buttonLink="/contact"
            />

            <Footer />
        </div>
    );
};

export default ITTraining;
