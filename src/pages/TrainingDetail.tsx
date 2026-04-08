import { useMemo, useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, Clock, BookOpen, Users, CheckCircle, PlayCircle, ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CourseCard from "@/components/CourseCard";
import OptimizedImage from "@/components/OptimizedImage";
import SearchFilter from "@/components/SearchFilter";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useTrainingData } from "@/hooks/useTrainingData";
import { Course } from "@/data/trainingData";
import PaymentModal from "@/components/PaymentModal";

const TrainingDetail = () => {
  const { id } = useParams();
  const { getCourseById, getCoursesByCategory, getAllCourses } = useTrainingData();
  const course = useMemo(() => getCourseById(id), [id, getCourseById]);
  const allCourses = useMemo(() => getAllCourses(), [getAllCourses]);
  const searchableCourses = useMemo(
    () => allCourses.filter(c => c.id !== course?.id),
    [allCourses, course?.id]
  );

  const [filteredCourses, setFilteredCourses] = useState<Course[]>(searchableCourses);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  if (!course) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-32 text-center">
          <h1 className="text-4xl font-bold mb-4">Training Program Not Found</h1>
          <Link to="/training">
            <Button variant="gradient">Browse Training Programs</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const relatedCourses = useMemo(
    () => course ? getCoursesByCategory(course.category, course.id).slice(0, 3) : [],
    [course, getCoursesByCategory]
  );

  useEffect(() => {
    if (searchableCourses.length > 0) {
      setFilteredCourses(searchableCourses);
    }
  }, [searchableCourses]);
  const displayCourses = filteredCourses;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-neutral-950 text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <Link to="/training" className="inline-flex items-center space-x-2 text-white/80 hover:text-white mb-6 group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back</span>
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
                  <span className="font-bold">{course.rating}</span>
                  <span className="text-white/60">({course.students.toLocaleString()} students)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <BookOpen className="w-5 h-5" />
                  <span>{course.lessons} lessons</span>
                </div>
              </div>

              <div className="mb-6">
                {course.instructors && course.instructors.length > 0 ? (
                  <div className="flex flex-col space-y-4">
                    <p className="text-sm text-white/60 font-medium uppercase tracking-wide">Instructors</p>
                    <div className="flex flex-wrap gap-6">
                      {course.instructors.map((instructor, idx) => (
                        <div key={idx} className="flex items-center space-x-3 bg-white/5 rounded-full pr-6 pl-1 py-1 border border-white/10">
                          <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 relative border-2 border-primary/20">
                            <OptimizedImage
                              src={instructor.image}
                              alt={instructor.name}
                              objectFit="cover"
                              className="w-full h-full"
                            />
                          </div>
                          <span className="font-semibold text-white text-sm">{instructor.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center space-x-4">
                    <div className="w-[60px] h-[60px] rounded-full overflow-hidden flex-shrink-0 relative border-2 border-primary/20">
                      <OptimizedImage
                        src={course.instructorImage || "https://i.pravatar.cc/100"}
                        alt={course.instructor}
                        objectFit="cover"
                        className="w-full h-full"
                      />
                    </div>
                    <div>
                      <p className="text-sm text-white/60">Instructor</p>
                      <p className="font-semibold text-lg">{course.instructor}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-card text-card-foreground p-8 rounded-2xl shadow-2xl sticky top-24">
                <div className="mb-8 space-y-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-medium text-muted-foreground line-through decoration-destructive/30">
                      Regular Price: AED {course.price.toLocaleString()}
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-black text-primary tracking-tighter">
                        AED {Math.round(course.price * 0.75).toLocaleString()}
                      </span>
                      <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded border border-primary/20 uppercase tracking-wider">
                        25% Special Offer
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                    <span>LIFETIME ACCESS • TAX INCLUDED</span>
                  </div>
                </div>
                <Button variant="hero" size="xl" className="w-full mb-4" onClick={() => setIsPaymentModalOpen(true)}>
                  Enroll Now
                </Button>
                <Button variant="outline" size="lg" className="w-full mb-6">
                  <PlayCircle className="mr-2" /> Preview Course
                </Button>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Duration</span>
                    <span className="font-semibold">{course.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Lessons</span>
                    <span className="font-semibold">{course.lessons}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Level</span>
                    <span className="font-semibold">{course.level}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Students</span>
                    <span className="font-semibold">{course.students.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Image */}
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

      {/* Course Content */}
      <section className="py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              {/* What You'll Learn */}
              <div>
                <h2 className="text-3xl font-bold mb-6">What You'll Learn</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {course.objectives.map((objective, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                      <span>{objective}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Course Curriculum */}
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

              {/* Requirements */}
              <div>
                <h2 className="text-3xl font-bold mb-6">Requirements</h2>
                <ul className="space-y-3">
                  {course.requirements.map((req, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="w-6 h-6 text-muted-foreground flex-shrink-0 mt-1" />
                      <span className="text-muted-foreground">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* About Instructor */}
              <div className="mb-16">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-3xl font-bold">About the Instructor</h2>
                  <div className="hidden md:block h-px flex-1 bg-border/60 ml-8"></div>
                </div>

                <div className="bg-card rounded-[2rem] p-8 md:p-10 border border-border/40 shadow-sm transition-shadow hover:shadow-md">
                  <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start">

                    {/* Left Column: Avatar & Quick Stats */}
                    <div className="w-full md:w-auto flex flex-col items-center md:items-start shrink-0">
                      {/* Mobile Hero Image / Desktop Avatar */}
                      <div className="w-[calc(100%+4rem)] -ml-8 -mr-8 -mt-8 mb-8 h-72 md:w-40 md:h-40 md:m-0 md:mb-6 md:rounded-full md:p-1 md:border-2 md:border-primary/10 relative rounded-t-[2rem] overflow-hidden md:overflow-visible group-hover:shadow-sm transition-all text-center md:text-left">
                        <div className="w-full h-full md:rounded-full overflow-hidden bg-muted relative">
                          <OptimizedImage
                            src={course.instructorImage || "https://i.pravatar.cc/150"}
                            alt={course.instructor}
                            objectFit="cover"
                            className="w-full h-full"
                          />
                        </div>
                        {/* Status Badge - Repositioned for Mobile Hero */}
                        <div className="absolute bottom-4 right-4 md:bottom-2 md:right-2 bg-background/90 backdrop-blur-sm p-2 md:p-1.5 rounded-full shadow-lg border border-border">
                          <CheckCircle className="w-5 h-5 md:w-4 text-primary fill-primary/20" />
                        </div>
                      </div>

                      {/* Desktop Stats (Hidden on Mobile) */}
                      <div className="hidden md:block w-full space-y-4 divide-y divide-border/40">
                        <div className="pt-4 first:pt-0 flex items-center justify-between md:justify-start gap-4 text-sm">
                          <span className="text-muted-foreground w-20">Students</span>
                          <span className="font-semibold">{course.students.toLocaleString()}</span>
                        </div>
                        <div className="pt-4 flex items-center justify-between md:justify-start gap-4 text-sm">
                          <span className="text-muted-foreground w-20">Rating</span>
                          <span className="font-semibold flex items-center gap-1">
                            {course.rating} <Star className="w-3 h-3 fill-primary text-primary" />
                          </span>
                        </div>
                        <div className="pt-4 flex items-center justify-between md:justify-start gap-4 text-sm">
                          <span className="text-muted-foreground w-20">Experience</span>
                          <span className="font-semibold">
                            {course.instructor === "Faiza Nasir"
                              ? "7+ Years"
                              : course.instructor === "Ehsanullah Harooni"
                                ? "11+ Years"
                                : course.instructor === "Shafiq Hussain" || course.instructor === "Muhammad Usman Ahmad Khan"
                                  ? "15+ Years"
                                  : "10+ Years"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Info & Details */}
                    <div className="flex-1 w-full">
                      <div className="mb-8 text-center md:text-left">
                        <h3 className="text-3xl font-bold mb-2">{course.instructor}</h3>
                        <div className="text-lg text-primary font-medium mb-4">
                          {course.instructor === "Muhammad Rizwan" && "Managing Director & Trainer"}
                          {course.instructor === "Muhammad Usman Ahmad Khan" && "Founder, CEO & Trainer"}
                          {!["Muhammad Rizwan", "Muhammad Usman Ahmad Khan"].includes(course.instructor) && "Professional Instructor"}
                        </div>

                        {/* Mobile Stats (Hidden on Desktop) */}
                        <div className="md:hidden grid grid-cols-3 gap-2 mb-6 w-full">
                          <div className="bg-secondary/20 p-3 rounded-xl border border-border/50 flex flex-col items-center justify-center text-center">
                            <span className="text-xl font-bold text-foreground">{course.students.toLocaleString()}</span>
                            <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Students</span>
                          </div>
                          <div className="bg-secondary/20 p-3 rounded-xl border border-border/50 flex flex-col items-center justify-center text-center">
                            <span className="text-xl font-bold text-foreground flex items-center gap-1">
                              {course.rating} <Star className="w-3 h-3 fill-primary text-primary" />
                            </span>
                            <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Rating</span>
                          </div>
                          <div className="bg-secondary/20 p-3 rounded-xl border border-border/50 flex flex-col items-center justify-center text-center">
                            <span className="text-xl font-bold text-foreground">
                              {course.instructor === "Faiza Nasir"
                                ? "7+"
                                : course.instructor === "Ehsanullah Harooni"
                                  ? "11+"
                                  : course.instructor === "Shafiq Hussain" || course.instructor === "Muhammad Usman Ahmad Khan"
                                    ? "15+"
                                    : "10+"}
                            </span>
                            <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Yrs Exp</span>
                          </div>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                          {course.instructor === "Muhammad Taimoor Sultan"
                            ? "A dedicated professional with a Master's in Civil Engineering, specializing in pressure & gravity networks."
                            : course.instructor === "Muhammad Rizwan"
                              ? "An experienced Civil Engineer with a focus on infrastructure, offering deep insights into road and utility projects."
                              : course.instructor === "Faiza Nasir"
                                ? "An Economics Master brings a unique perspective to Real Estate Management with over 7 years of Dubai market experience."
                                : course.instructor === "Ehsanullah Harooni"
                                  ? "A seasoned Civil Engineer with over a decade of experience in road and structural building design."
                                  : course.instructor === "Shafiq Hussain"
                                    ? "A versatile BIM Engineer with extensive 15+ years experience across architecture, MEP, and structural design."
                                    : course.instructor === "Muhammad Usman Ahmad Khan"
                                      ? "A distinguished leader and Civil Engineer with 15+ years of expertise in large-scale infrastructure projects."
                                      : "A highly qualified professional dedicated to delivering industry-standard training."}
                        </p>
                      </div>

                      <div className="space-y-8">
                        <div>
                          <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4">Core Expertise</h4>
                          <div className="flex flex-wrap gap-2">
                            {(course.instructor === "Muhammad Taimoor Sultan"
                              ? "Pressure Networks, Gravity Networks, Road Design, Geometric Design"
                              : course.instructor === "Muhammad Rizwan"
                                ? "Infrastructure, Roads, Wet Utilities, Dry Utilities"
                                : course.instructor === "Faiza Nasir"
                                  ? "Real Estate, Sales Management, Market Analysis, Dubai Market"
                                  : course.instructor === "Ehsanullah Harooni"
                                    ? "Road Design, Structural Design, Building Design, Civil Engineering"
                                    : course.instructor === "Shafiq Hussain"
                                      ? "BIM Modeling, Revit Architecture, MEP Design, Structural Design"
                                      : course.instructor === "Muhammad Usman Ahmad Khan"
                                        ? "Roads, Utilities, Bridges, Culverts, Grading, BIM Modeling"
                                        : "Water Systems, Hydraulic Modeling, Infrastructure"
                            ).split(',').map((item, i) => (
                              <span key={i} className="inline-flex items-center px-3 py-1 md:px-4 md:py-1.5 rounded-full text-xs md:text-sm font-medium bg-secondary/40 text-secondary-foreground border border-border/50 hover:bg-secondary/60 transition-colors cursor-default">
                                {item.trim()}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4">Software Proficiency</h4>
                          <div className="flex flex-wrap gap-3">
                            {(course.instructor === "Muhammad Taimoor Sultan"
                              ? "WaterGEMS, SewerGEMS, Civil3d, AutoCAD"
                              : course.instructor === "Muhammad Rizwan"
                                ? "AutoCAD, Microstation"
                                : course.instructor === "Faiza Nasir"
                                  ? "CRM, Digital Marketing Tools"
                                  : course.instructor === "Ehsanullah Harooni"
                                    ? "Civil 3d, CSI Etabs, SAFE"
                                    : course.instructor === "Shafiq Hussain"
                                      ? "Revit Arch, Revit MEP, Revit Structure"
                                      : course.instructor === "Muhammad Usman Ahmad Khan"
                                        ? "Civil 3D, Infraworks, Twinmotion, Lumion, Navisworks"
                                        : "AutoCAD, Civil 3D, Revit, ETABS"
                            ).split(',').map((software, i) => (
                              <div key={i} className="flex items-center space-x-2 text-xs md:text-sm text-foreground/80 bg-background px-2.5 py-1 md:px-3 md:py-1.5 rounded-md border border-border/60 shadow-sm">
                                <div className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-primary shrink-0" />
                                <span>{software.trim()}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar - Mobile CTA */}
            <div className="lg:hidden">
              <div className="bg-card p-8 rounded-2xl shadow-xl sticky top-24">
                <Button variant="hero" size="xl" className="w-full" onClick={() => setIsPaymentModalOpen(true)}>
                  Enroll Now - AED {Math.round(course.price * 0.75)}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Browse All Programs Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl lg:text-5xl font-bold mb-4">Browse All Training Programs</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Search and filter through our comprehensive collection of professional training programs
              </p>
            </div>

            {/* Search Filter Component */}
            <div className="mb-12">
              <SearchFilter
                courses={searchableCourses}
                onFilterChange={setFilteredCourses}
                placeholder="Search by title, description, instructor, or category..."
              />
            </div>

            {/* Filtered Results */}
            {displayCourses.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayCourses.map(courseItem => (
                  <CourseCard key={courseItem.id} {...courseItem} basePath="training" />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-xl text-muted-foreground mb-4">No training programs found matching your criteria.</p>
                <Button
                  variant="outline"
                  onClick={() => setFilteredCourses(searchableCourses)}
                >
                  Clear Filters
                </Button>
              </div>
            )}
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
                <CourseCard key={courseItem.id} {...courseItem} basePath="training" />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />

      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        amount={Number(String(course.price).replace(/[^0-9.]/g, '')) || 0}
        courseTitle={course.title}
        enableDiscount={true}
        installmentTotal={course.id === 't25' ? 1700 : (course.id === 't31' ? 2700 : (course.id === 't37' ? 2700 : (course.id === 't39' ? 4200 : 1640)))}
      />
    </div>
  );
};

export default TrainingDetail;

