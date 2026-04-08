import { useMemo } from "react";
import { ArrowRight, Building2, GraduationCap, Rocket, Briefcase, Target, Trophy, TrendingUp, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CourseCard from "@/components/CourseCard";
import OptimizedImage from "@/components/OptimizedImage";
import { Button } from "@/components/ui/button";
import { useTrainingData } from "@/hooks/useTrainingData";
import ReviewCard from "@/components/ReviewCard";
import Carousel from "@/components/Carousel";
import { EngineeringConsultancySection } from "@/pages/EngineeringConsultancySection";
import SectionHeader from "@/components/SectionHeader";
import StatCard from "@/components/StatCard";
// import ExpertiseCard from "@/components/ExpertiseCard";
import ProgramCard from "@/components/ProgramCard";
import { homeStats, homeTrainingPrograms, homeReviews } from "@/data/homePageData";
import { itServicesData } from "@/data/itServicesData";

const Index = () => {
  const { getFeaturedCourses } = useTrainingData();
  const featuredCourses = useMemo(() => getFeaturedCourses(3), [getFeaturedCourses]);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        {/* Enhanced Background Layers */}
        {/* Clean Light/Dark Background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-100 via-white to-slate-50 dark:from-slate-900 dark:via-[#0a0a0a] dark:to-black"></div>

        {/* Subtle Ambient Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl opacity-20 pointer-events-none">
          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-amber-500/30 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] xl:text-7xl 2xl:text-8xl font-black mb-6 leading-[1.1] tracking-tight">
                <span className="block text-slate-900 dark:text-white mb-1 lg:mb-2 drop-shadow-lg font-black">Empowering</span>
                <span className="block bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 dark:from-amber-400 dark:via-yellow-400 dark:to-amber-500 bg-clip-text text-transparent bg-[length:200%_200%] animate-gradient drop-shadow-lg font-black">
                  Civil Engineers
                </span>
                <span className="block text-slate-900 dark:text-white mt-1 lg:mt-2 text-3xl sm:text-4xl md:text-5xl lg:text-[48px] xl:text-6xl 2xl:text-7xl font-extrabold drop-shadow-lg">
                  Through Innovation and Training
                </span>
              </h1>
              <p className="text-[16px] text-slate-600 dark:text-gray-300 mb-8 leading-relaxed">
                At Smart Technical Hub, we take pride in offering expert Engineering Consultancy services powered by a team of highly qualified, experienced, and industry-recognized engineers who bring practical insight and technical excellence to every project.
                Alongside consultancy, we provide Professional Training Programs led by working professionals and field experts, ensuring our learners gain real-world knowledge and industry-ready skills.
                With over four years of proven experience in the civil designing field, Smart Technical Hub stands as your trusted partner — engineering success, empowering growth, and shaping the future.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/engineering-consultancy">
                  <Button size="xl" className="w-full sm:w-auto text-lg font-bold px-8">
                    Explore Our Services <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="animate-scale-in w-full rounded-3xl overflow-hidden shadow-2xl">
              <OptimizedImage
                src="/home-one.jpeg"
                alt="Online Learning"
                loading="eager"
                priority
                objectFit="cover"
                className="w-full h-auto rounded-3xl"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Compact Premium Gold Theme */}
      <section className="relative py-20 overflow-hidden bg-background">
        {/* Warm Background Glows */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full  -translate-y-1/2 mix-blend-multiply" />
          <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full translate-y-1/2 mix-blend-multiply" />
          <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.02]" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeader
            badge="Signature Momentum"
            title={
              <>
                Metrics that echo our <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 animate-gradient bg-[length:200%_auto]">
                  Engineering Prowess
                </span>
              </>
            }
            description="Every number represents a structured learning path, consulting outcome, or training cohort that shipped real infrastructure value."
          />

          {/* Attractive Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {homeStats.map((stat, index) => (
              <StatCard key={index} {...stat} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section with Parallax Background */}
      <section className="relative py-24 bg-fixed bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80")' }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary/90 mix-blend-multiply" />
        <div className="container relative mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
            {[
              { number: "500+", label: "Projects Completed" },
              { number: "50+", label: "Expert Consultants" },
              { number: "1000+", label: "Students Trained" },
              { number: "15+", label: "Years Experience" }
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <h3 className="text-4xl lg:text-5xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </h3>
                <p className="text-white/80 font-medium text-lg">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Training Features */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Why Choose Smart Technical HUB?</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We bridge the gap between academic knowledge and industry requirements through practical, hands-on training and expert consultancy.
            </p>
          </div>
        </div>
      </section>



      {/* Our Training Programs */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Our Training Programs"
            description="Discover our comprehensive training programs designed for your success"
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} {...course} basePath="training" />
            ))}
          </div>
          <div className="text-center">
            <Link to="/training">
              <Button variant="gradient" size="lg">
                View All Training Programs <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Training Programs - Eye-Catching Redesign */}
      <section className="relative py-24 bg-background overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-50/50 rounded-full blur-[80px] translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-[80px] -translate-x-1/3 translate-y-1/3" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeader
            badge="Skill Acceleration"
            title="Training Programs"
            description="Comprehensive training solutions designed to bridge the gap between academic theory and industry reality."
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {homeTrainingPrograms.map((program, index) => (
              <ProgramCard
                key={index}
                title={program.title}
                description={program.description}
                icon={program.icon}
                link="/training"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Consultancy Section */}
      <EngineeringConsultancySection />

      {/* Featured IT Training Course */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Featured IT Training Course"
            description="Master modern web development with our comprehensive Full Stack Development program. Build production-ready applications from front-end to back-end."
            className="mb-12"
          />
          <div className="max-w-md">
            {itServicesData.slice(0, 1).map((course) => (
              <CourseCard key={course.id} {...course} basePath="it-services" />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/it-training">
              <Button variant="gradient" size="lg">
                View All IT Training Courses <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ITServicesSection */}
      {/* <ITServicesSection /> */}

      {/* Testimonials */}
      <section className="py-16 md:py-24 px-2 md:px-6 bg-secondary/30">
        <div className="w-full mx-auto">
          <SectionHeader
            title="Success Stories"
            description="See how Smart Technical HUB helped professionals land their dream jobs"
            className="mb-12 md:mb-16"
          />

          <Carousel
            itemsPerView={{ mobile: 1, tablet: 2, desktop: 3 }}
            autoPlay={true}
            autoPlayInterval={2000}
            showDots={true}
          >
            {homeReviews.map((review) => (
              <ReviewCard
                key={review.id}
                rating={review.rating}
                text={review.text}
                name={review.name}
                title={review.title}
                avatar={review.avatar}
              />
            ))}
          </Carousel>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
