import { useMemo, useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Star, Clock, BookOpen, Users, CheckCircle, PlayCircle, ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CourseCard from "@/components/CourseCard";
import OptimizedImage from "@/components/OptimizedImage";
import SearchFilter from "@/components/SearchFilter";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { itServicesData, ITService } from "@/data/itServicesData";
import PaymentModal from "@/components/PaymentModal";

const ITServicesDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const service = useMemo(() =>
    itServicesData.find(s => s.id === id),
    [id]
  );

  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  const allServices = useMemo(() => itServicesData, []);
  // Exclude current service from search results
  const searchableServices = useMemo(
    () => allServices.filter(s => s.id !== service?.id),
    [allServices, service?.id]
  );

  const [filteredServices, setFilteredServices] = useState<ITService[]>(searchableServices);

  // Update filteredServices when searchableServices changes
  useEffect(() => {
    if (searchableServices.length > 0) {
      setFilteredServices(searchableServices);
    }
  }, [searchableServices]);

  // Display services - SearchFilter will update filteredServices via onFilterChange
  const displayServices = filteredServices;

  if (!service) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-32 text-center">
          <h1 className="text-4xl font-bold mb-4">IT Service Not Found</h1>
          <Link to="/it-services">
            <Button variant="gradient">Browse IT Services</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const relatedServices = useMemo(
    () => allServices.filter(s => s.id !== service.id).slice(0, 3),
    [allServices, service.id]
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-gray-900 dark:to-gray-800 text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center space-x-2 text-white/80 hover:text-white mb-6 group cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back</span>
          </button>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="inline-block bg-primary px-3 py-1 rounded-full text-gray-900 font-semibold mb-4">
                IT Services
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold mb-4 text-white">{service.title}</h1>
              <p className="text-xl text-white/80 mb-6">{service.description}</p>

              <div className="flex flex-wrap items-center gap-6 mb-6">
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 fill-primary text-primary" />
                  <span className="font-bold">{service.rating}</span>
                  <span className="text-white/60">({service.students.toLocaleString()} students)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>{service.duration}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <BookOpen className="w-5 h-5" />
                  <span>{service.lessons} lessons</span>
                </div>
              </div>

              <div className="flex items-center space-x-4 mb-6">
                <div className="w-[60px] h-[60px] rounded-full overflow-hidden flex-shrink-0 relative">
                  <OptimizedImage
                    src={service.instructorImage || "https://i.pravatar.cc/100"}
                    alt={service.instructor}
                    objectFit="cover"
                    className="w-full h-full"
                  />
                </div>
                <div>
                  <div className="text-sm text-white/60">Instructor</div>
                  <div className="font-semibold">{service.instructor}</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-card text-card-foreground p-8 rounded-2xl shadow-2xl sticky top-24">
                <div className="mb-6">
                  <div className="text-4xl font-bold text-primary mb-2">AED {service.price}</div>
                  <div className="text-sm text-muted-foreground">One-time payment</div>
                </div>
                <Button
                  type="button"
                  variant="hero"
                  size="xl"
                  className="w-full mb-4"
                  onClick={() => {
                    console.log("Enroll clicked (Desktop)");
                    setIsPaymentModalOpen(true);
                  }}
                >
                  Enroll Now
                </Button>
                <Button variant="outline" size="lg" className="w-full mb-6">
                  <PlayCircle className="mr-2" /> Preview Course
                </Button>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Duration</span>
                    <span className="font-semibold">{service.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Lessons</span>
                    <span className="font-semibold">{service.lessons}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Level</span>
                    <span className="font-semibold">{service.level}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Students</span>
                    <span className="font-semibold">{service.students.toLocaleString()}</span>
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
          <div className="w-full h-96 rounded-2xl shadow-2xl overflow-hidden">
            <OptimizedImage
              src={service.image}
              alt={service.title}
              loading="lazy"
              objectFit="cover"
              className="w-full h-full"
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
                  {service.objectives.map((objective, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                      <span>{objective}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Course Curriculum */}
              <div>
                <h2 className="text-3xl font-bold mb-6">Course Curriculum</h2>
                <Accordion type="single" collapsible className="space-y-4">
                  {service.curriculum.map((module, index) => (
                    <AccordionItem key={index} value={`module-${index}`} className="border rounded-lg px-6">
                      <AccordionTrigger className="text-lg font-semibold">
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
                  {service.requirements.map((req, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="w-6 h-6 text-muted-foreground flex-shrink-0 mt-1" />
                      <span className="text-muted-foreground">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* About Instructor */}
              <div>
                <h2 className="text-3xl font-bold mb-6">About the Instructor</h2>
                <div className="flex flex-col md:flex-row items-start md:space-x-6 bg-card p-4 md:p-8 rounded-2xl space-y-4 md:space-y-0">
                  <div className="md:w-[144px] md:h-[144px] w-[80px] h-[80px] rounded-full overflow-hidden flex-shrink-0 mx-auto md:mx-0 relative">
                    <OptimizedImage
                      src={service.instructorImage || "https://i.pravatar.cc/150"}
                      alt={service.instructor}
                      objectFit="cover"
                      className="w-full h-full"
                    />
                  </div>
                  <div className="flex-1 w-full text-center md:text-left">
                    <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-2">{service.instructor}</h3>
                    <div className="mb-4 space-y-3 text-left">
                      <div>
                        <span className="text-lg font-semibold">Qualification: </span>
                        <span className="text-muted-foreground">
                          Full Stack Web Developer with extensive industry experience
                        </span>
                      </div>
                      <div>
                        <span className="text-lg font-semibold">Area of Expertise: </span>
                        <span className="text-muted-foreground">
                          Front-end and Back-end Web Development, React.js, Next.js, Node.js, Express.js, MongoDB
                        </span>
                      </div>
                      <div>
                        <span className="text-lg font-semibold">Technologies: </span>
                        <span className="text-muted-foreground">
                          HTML, CSS, JavaScript, React.js, Next.js, Node.js, Express.js, MongoDB, Git, and modern web development tools
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col md:flex-row items-center md:items-start md:space-x-6 space-y-2 md:space-y-0 text-sm">
                      <div className="flex items-center space-x-2">
                        <Users size={16} />
                        <span>{service.students.toLocaleString()} students</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Star className="fill-primary text-primary" size={16} />
                        <span>{service.rating} rating</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar - Mobile CTA */}
            <div className="lg:hidden">
              <div className="bg-card p-8 rounded-2xl shadow-xl sticky top-24">
                <Button
                  type="button"
                  variant="hero"
                  size="xl"
                  className="w-full"
                  onClick={() => {
                    console.log("Enroll clicked (Mobile)");
                    setIsPaymentModalOpen(true);
                  }}
                >
                  Enroll Now - AED {service.price}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Browse All Services Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl lg:text-5xl font-bold mb-4">Browse All IT Services</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Search and filter through our comprehensive collection of IT services and training programs
              </p>
            </div>

            {/* Search Filter Component */}
            <div className="mb-12">
              <SearchFilter
                courses={searchableServices.map(s => ({
                  id: s.id,
                  title: s.title,
                  description: s.description,
                  image: s.image,
                  price: s.price,
                  rating: s.rating,
                  students: s.students,
                  duration: s.duration,
                  lessons: s.lessons,
                  instructor: s.instructor,
                  instructorImage: s.instructorImage,
                  category: "IT Services",
                  level: s.level,
                  objectives: s.objectives,
                  requirements: s.requirements,
                  curriculum: s.curriculum
                }))}
                onFilterChange={(filtered) => {
                  setFilteredServices(filtered.map(c => {
                    const original = itServicesData.find(s => s.id === c.id);
                    return original!;
                  }));
                }}
                placeholder="Search by title, description, instructor, or category..."
              />
            </div>

            {/* Filtered Results */}
            {displayServices.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayServices.map(serviceItem => (
                  <CourseCard key={serviceItem.id} {...serviceItem} basePath="it-services" />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-xl text-muted-foreground mb-4">No IT services found matching your criteria.</p>
                <Button
                  variant="outline"
                  onClick={() => setFilteredServices(searchableServices)}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4 lg:px-8">
            <h2 className="text-3xl font-bold mb-12 text-center">Related Services</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedServices.map(serviceItem => (
                <CourseCard key={serviceItem.id} {...serviceItem} basePath="it-services" />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />

      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        amount={service.price || 0}
        courseTitle={service.title}
        enableDiscount={false}
      />
    </div>
  );
};

export default ITServicesDetail;
