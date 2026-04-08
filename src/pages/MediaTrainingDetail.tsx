import { useMemo, useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, Clock, BookOpen, CheckCircle, PlayCircle, ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CourseCard from "@/components/CourseCard";
import OptimizedImage from "@/components/OptimizedImage";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { mediaTrainingData } from "@/data/mediaTrainingData";
import PaymentModal from "@/components/PaymentModal";

const MediaTrainingDetail = () => {
    const { id } = useParams();
    const course = useMemo(() => mediaTrainingData.find(c => c.id === id), [id]);

    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

    // Suggest other media courses
    const relatedCourses = useMemo(
        () => mediaTrainingData.filter(c => c.id !== id).slice(0, 3),
        [id]
    );

    if (!course) {
        return (
            <div className="min-h-screen bg-background">
                <Header />
                <div className="container mx-auto px-4 py-32 text-center">
                    <h1 className="text-4xl font-bold mb-4">Training Program Not Found</h1>
                    <Link to="/media-hub-training">
                        <Button variant="gradient">Browse Training Programs</Button>
                    </Link>
                </div>
                <Footer />
            </div>
        );
    }

    const hasPrice = course.price > 0;

    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Hero Section */}
            <section className="pt-32 pb-12 bg-neutral-950 text-white">
                <div className="container mx-auto px-4 lg:px-8">
                    <Link to="/media-hub-training" className="inline-flex items-center space-x-2 text-white/80 hover:text-white mb-6 group">
                        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        <span className="font-medium">Back to Media Training</span>
                    </Link>

                    <div className="grid lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2">
                            <div className="inline-block bg-primary px-3 py-1 rounded-full text-black font-semibold mb-4">
                                {course.category}
                            </div>
                            <h1 className="text-4xl lg:text-5xl font-bold mb-4">{course.title}</h1>
                            <p className="text-xl text-white/80 mb-6">{course.description}</p>

                            <div className="flex flex-wrap items-center gap-6 mb-6">
                                <div className="flex items-center space-x-2">
                                    <Star className="w-5 h-5 fill-primary text-primary" />
                                    <span className="font-bold">{course.rating > 0 ? course.rating : "New"}</span>
                                    {course.students > 0 && <span className="text-white/60">({course.students.toLocaleString()} students)</span>}
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Clock className="w-5 h-5" />
                                    <span>{course.duration}</span>
                                </div>
                            </div>

                            {/* <div className="flex items-center space-x-4 mb-6">
                                <div className="w-[60px] h-[60px] rounded-full overflow-hidden flex-shrink-0 relative border-2 border-primary/20 bg-muted">
                                    <OptimizedImage
                                        src="https://i.pravatar.cc/150?u=media"
                                        alt={course.instructor}
                                        objectFit="cover"
                                        className="w-full h-full"
                                    />
                                </div>
                                <div>
                                    <p className="text-sm text-white/60">Instructor</p>
                                    <p className="font-semibold text-lg">{course.instructor}</p>
                                </div>
                            </div> */}
                        </div>

                        <div className="lg:col-span-1">
                            <div className="bg-card text-card-foreground p-8 rounded-2xl shadow-2xl sticky top-24">
                                <div className="mb-6">
                                    <div className="text-4xl font-bold text-primary mb-2">
                                        {hasPrice ? `AED ${course.price}` : "Contact for Price"}
                                    </div>
                                    <div className="text-sm text-muted-foreground">{hasPrice ? "One-time payment" : "Get in touch for details"}</div>
                                </div>

                                {hasPrice ? (
                                    <Button variant="hero" size="xl" className="w-full mb-4" onClick={() => setIsPaymentModalOpen(true)}>
                                        Enroll Now
                                    </Button>
                                ) : (
                                    <Link to="/contact">
                                        <Button variant="hero" size="xl" className="w-full mb-4">
                                            Contact Us
                                        </Button>
                                    </Link>
                                )}

                                <div className="space-y-3 text-sm">
                                    <div className="flex items-center justify-between">
                                        <span className="text-muted-foreground">Duration</span>
                                        <span className="font-semibold">{course.duration}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-muted-foreground">Level</span>
                                        <span className="font-semibold">{course.level}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Course Image */}
            {course.image && (
                <section className="py-12">
                    <div className="container mx-auto px-4 lg:px-8">
                        <div className="w-full rounded-2xl shadow-2xl overflow-hidden bg-muted/20">
                            <OptimizedImage
                                src={course.image}
                                alt={course.title}
                                loading="lazy"
                                className="w-full h-auto max-h-[600px] object-contain mx-auto"
                                sizes="100vw"
                            />
                        </div>
                    </div>
                </section>
            )}

            {/* Course Content */}
            <section className="py-12">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="grid lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2 space-y-12">

                            {/* What You'll Learn (Objectives) */}
                            {course.objectives && course.objectives.length > 0 && (
                                <div>
                                    <h2 className="text-3xl font-bold mb-6">What You'll Learn</h2>
                                    <div className="grid md:grid-cols-1 gap-4">
                                        {course.objectives.map((objective, index) => (
                                            <div key={index} className="flex items-start space-x-3">
                                                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                                                <span>{objective}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Course Curriculum */}
                            {course.curriculum && course.curriculum.length > 0 && (
                                <div>
                                    <h2 className="text-3xl font-bold mb-6">Program Curriculum</h2>
                                    <Accordion type="single" collapsible className="space-y-4">
                                        {course.curriculum.map((module, index) => (
                                            <AccordionItem key={index} value={`module-${index}`} className="border rounded-lg px-6">
                                                <AccordionTrigger className="text-lg font-semibold text-left hover:no-underline py-4">
                                                    {module.module}
                                                </AccordionTrigger>
                                                <AccordionContent>
                                                    <ul className="space-y-2">
                                                        {module.topics.map((topic, topicIndex) => (
                                                            <li key={topicIndex} className="flex items-center space-x-2 text-muted-foreground">
                                                                <PlayCircle size={16} />
                                                                <span>{topic}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </AccordionContent>
                                            </AccordionItem>
                                        ))}
                                    </Accordion>
                                </div>
                            )}

                            {/* Fallback for simple 'topics' array if no curriculum structure */}
                            {(!course.curriculum || course.curriculum.length === 0) && course.topics && (
                                <div>
                                    <h2 className="text-3xl font-bold mb-6">Topics Covered</h2>
                                    <ul className="grid md:grid-cols-2 gap-3">
                                        {course.topics.map((topic, index) => (
                                            <li key={index} className="flex items-start space-x-3">
                                                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                                                <span>{topic}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Features if available */}
                            {course.features && course.features.length > 0 && (
                                <div>
                                    <h2 className="text-3xl font-bold mb-6">Course Features</h2>
                                    <div className="grid md:grid-cols-2 gap-4">
                                        {course.features.map((feature, index) => (
                                            <div key={index} className="bg-secondary/20 p-4 rounded-xl border border-border/50">
                                                <span className="font-medium">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                        </div>

                        {/* Sidebar - Mobile CTA */}
                        <div className="lg:hidden">
                            <div className="bg-card p-8 rounded-2xl shadow-xl sticky top-24">
                                {hasPrice ? (
                                    <Button variant="hero" size="xl" className="w-full" onClick={() => setIsPaymentModalOpen(true)}>
                                        Enroll Now
                                    </Button>
                                ) : (
                                    <Link to="/contact">
                                        <Button variant="hero" size="xl" className="w-full">
                                            Contact Us
                                        </Button>
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Courses */}
            {relatedCourses.length > 0 && (
                <section className="py-20 bg-secondary/30">
                    <div className="container mx-auto px-4 lg:px-8">
                        <h2 className="text-3xl font-bold mb-12 text-center">Related Programs</h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {relatedCourses.map(courseItem => (
                                <CourseCard key={courseItem.id} {...courseItem} basePath="media-hub-training" />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <Footer />

            <PaymentModal
                isOpen={isPaymentModalOpen}
                onClose={() => setIsPaymentModalOpen(false)}
                amount={course.price || 0}
                courseTitle={course.title}
                enableDiscount={false}
            />
        </div>
    );
};

export default MediaTrainingDetail;
