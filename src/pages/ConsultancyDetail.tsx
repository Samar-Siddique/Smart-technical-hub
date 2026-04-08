import { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, Clock, BookOpen, Users, ArrowLeft, ZoomIn, X, ChevronLeft, ChevronRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CourseCard from "@/components/CourseCard";
import OptimizedImage from "@/components/OptimizedImage";
import { Button } from "@/components/ui/button";
import { engineeringConsultancyData, Project } from "@/data/engineeringConsultancyData";
import { projectNames } from "@/data/projectsData";

const ConsultancyDetail = () => {
  const { id } = useParams();
  const [selectedProjectIndex, setSelectedProjectIndex] = useState<number | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);

  const service = useMemo(() =>
    engineeringConsultancyData.find(s => s.id === id),
    [id]
  );

  const projects = useMemo(() => {
    if (!service) return [];

    const explicitProjects = service.projects || [];

    // Convert legacy gallery images to Project objects
    const galleryProjects = (service.gallery || []).map((img, idx) => ({
      title: projectNames[idx % projectNames.length],
      images: [img]
    }));

    // Combine them. You might want to put explicit projects first.
    return [...explicitProjects, ...galleryProjects];
  }, [service]);

  const handleNextProject = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedProjectIndex !== null) {
      setSelectedProjectIndex((prev) => (prev! + 1) % projects.length);
    }
  };

  const handlePrevProject = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedProjectIndex !== null) {
      setSelectedProjectIndex((prev) => (prev! - 1 + projects.length) % projects.length);
    }
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedProjectIndex !== null) {
      const currentProject = projects[selectedProjectIndex];
      if (currentProject && currentProject.images.length > 1) {
        setSelectedImageIndex((prev) => (prev + 1) % currentProject.images.length);
      }
    }
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedProjectIndex !== null) {
      const currentProject = projects[selectedProjectIndex];
      if (currentProject && currentProject.images.length > 1) {
        setSelectedImageIndex((prev) => (prev - 1 + currentProject.images.length) % currentProject.images.length);
      }
    }
  };

  const allServices = useMemo(() => engineeringConsultancyData, []);
  const relatedServices = useMemo(
    () => allServices.filter(s => s.id !== service?.id).slice(0, 3),
    [allServices, service?.id]
  );

  if (!service) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-32 text-center">
          <h1 className="text-4xl font-bold mb-4">Consultancy Service Not Found</h1>
          <Link to="/engineering-consultancy">
            <Button variant="gradient">Browse Consultancy Services</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-gradient-to-br from-foreground to-foreground/90 text-background">
        <div className="container mx-auto px-4 lg:px-8">
          <Link to="/engineering-consultancy" className="inline-flex items-center space-x-2 text-background/80 hover:text-background mb-6 group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back</span>
          </Link>

          <div className="max-w-4xl">
            <div className="inline-block bg-primary px-3 py-1 rounded-full text-foreground font-semibold mb-4">
              Engineering Consultancy
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">{service.title}</h1>
            <p className="text-xl text-background/80 mb-6">{service.description}</p>

            <div className="flex flex-wrap items-center gap-6 mb-6">
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 fill-primary text-primary" />
                <span className="font-bold">{service.rating}</span>
                <span className="text-background/60">({service.students.toLocaleString()} projects)</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5" />
                <span>{service.duration}</span>
              </div>
              <div className="flex items-center space-x-2">
                <BookOpen className="w-5 h-5" />
                <span>{service.lessons} deliverables</span>
              </div>
            </div>

            <div className="flex items-center space-x-4 mb-6">
              <div className="w-[60px] h-[60px] rounded-full overflow-hidden flex-shrink-0 bg-primary/20 flex items-center justify-center">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <div>
                <div className="text-sm text-background/60">Expert Team</div>
                <div className="font-semibold">{service.instructor}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Image */}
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

      {/* Project Images Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore our portfolio of successful projects and engineering solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="flex flex-col">
                <div
                  className="group relative aspect-video rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500"
                  onClick={() => {
                    setSelectedProjectIndex(index);
                    setSelectedImageIndex(0);
                  }}
                >
                  {project.images.length > 1 ? (
                    <div className="absolute inset-0 w-full h-full flex flex-col">
                      {project.images.slice(0, 2).map((img, imgIdx) => (
                        <div key={imgIdx} className="relative w-full h-1/2 border-b border-white/10 last:border-b-0 overflow-hidden">
                          <OptimizedImage
                            src={img}
                            alt={`${project.title} ${imgIdx + 1}`}
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <OptimizedImage
                      src={project.images[0]}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  )}

                  {/* Multiple Images Indicator */}
                  {project.images.length > 2 && (
                    <div className="absolute top-4 right-4 bg-black/60 text-white text-xs font-bold px-2 py-1 rounded-md backdrop-blur-md z-10">
                      +{project.images.length - 2} More
                    </div>
                  )}

                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px] z-20">
                    <div className="bg-white/10 p-4 rounded-full border border-white/20 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <ZoomIn className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
                {/* Project Name Below Image */}
                <h3 className="text-foreground font-semibold text-xl mt-4 text-center">
                  {project.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedProjectIndex !== null && (
        <div
          className="fixed inset-0 z-[10000] bg-black flex flex-col items-center justify-center animate-fade-in overflow-hidden"
          onClick={() => setSelectedProjectIndex(null)}
          onMouseEnter={() => document.body.style.overflow = 'hidden'}
          onMouseLeave={() => document.body.style.overflow = 'auto'}
        >
          {/* Header Section */}
          <div className="absolute top-0 left-0 right-0 z-[10002] bg-black py-6 px-8 border-b border-white/10">
            <div className="container mx-auto flex items-center justify-between">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-1">Our Finished Projects</h2>
                <p className="text-white/80 text-sm md:text-base">Professional Engineering Solutions</p>
              </div>
              <button
                className="text-white/90 hover:text-white hover:bg-white/20 rounded-full p-3 transition-all hover:rotate-90 duration-300 backdrop-blur-sm bg-white/10"
                onClick={() => {
                  setSelectedProjectIndex(null);
                  document.body.style.overflow = 'auto';
                }}
                aria-label="Close preview"
              >
                <X className="w-8 h-8 md:w-10 md:h-10" />
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="relative w-full max-w-7xl flex-1 flex items-center justify-between px-4 md:px-8 gap-6 py-24">
            {/* Prev Project Button */}
            <button
              className="z-[10001] text-white/80 hover:text-white hover:bg-white/20 rounded-full p-3 md:p-4 transition-all hover:scale-110 duration-300 backdrop-blur-md bg-white/10 shadow-xl"
              onClick={handlePrevProject}
              aria-label="Previous project"
            >
              <ChevronLeft className="w-8 h-8 md:w-10 md:h-10" />
            </button>

            {/* Image Container */}
            <div
              className="relative flex-1 h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full h-full flex flex-col items-center justify-center">
                {projects[selectedProjectIndex].images.length > 1 ? (
                  <div className="flex flex-col md:flex-row gap-6 w-full max-w-[90vw] items-stretch justify-center">
                    {projects[selectedProjectIndex].images.map((img, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-center group flex-1"
                      >
                        <div className="w-full flex flex-col" style={{ height: '60vh' }}>
                          <div className="relative flex-1 rounded-xl overflow-hidden border-2 border-white/20 shadow-2xl transition-all duration-500 group-hover:border-primary/60 group-hover:shadow-primary/30 bg-neutral-900">
                            <img
                              src={img}
                              alt={`${projects[selectedProjectIndex].title} - View ${idx + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          {/* Image Label - Always Visible */}
                          <div className="mt-3 bg-white/10 backdrop-blur-md rounded-lg px-4 py-2.5 shadow-xl border border-white/20">
                            <p className="text-white text-sm font-semibold text-center">
                              {idx === 0 ? 'Design View' : 'Technical Drawing'}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full w-full">
                    <img
                      src={projects[selectedProjectIndex].images[0]}
                      alt={projects[selectedProjectIndex].title}
                      className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl border-2 border-white/20"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Next Project Button */}
            <button
              className="z-[10001] text-white/80 hover:text-white hover:bg-white/20 rounded-full p-3 md:p-4 transition-all hover:scale-110 duration-300 backdrop-blur-md bg-white/10 shadow-xl"
              onClick={handleNextProject}
              aria-label="Next project"
            >
              <ChevronRight className="w-8 h-8 md:w-10 md:h-10" />
            </button>
          </div>

          {/* Footer Section */}
          <div className="absolute bottom-0 left-0 right-0 z-[10002] bg-black py-8 px-8 border-t border-white/10">
            <div className="container mx-auto">
              <div className="text-center">
                <h3 className="text-white font-bold text-xl md:text-2xl mb-2">
                  {projects[selectedProjectIndex].title}
                </h3>
                <div className="flex items-center justify-center gap-4 text-white/90 text-sm">
                  <span className="flex items-center gap-2 font-medium">
                    <div className="w-2 h-2 rounded-full bg-primary shadow-lg shadow-primary/50"></div>
                    Project {selectedProjectIndex + 1} of {projects.length}
                  </span>
                  <span className="hidden md:inline text-white/60">•</span>
                  <span className="hidden md:inline font-medium">{service.title}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Browse All Services Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl lg:text-5xl font-bold mb-4">Browse All Consultancy Services</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Explore our comprehensive range of engineering consultancy services
              </p>
            </div>

            {/* Services Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {allServices.filter(s => s.id !== service.id).map(serviceItem => (
                <CourseCard key={serviceItem.id} {...serviceItem} basePath="engineering-consultancy" />
              ))}
            </div>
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
                <CourseCard key={serviceItem.id} {...serviceItem} basePath="engineering-consultancy" />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default ConsultancyDetail;

