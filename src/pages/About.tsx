import {
  Shield,
  Lightbulb,
  Handshake,
  Zap,
  Leaf,
  Users,
  Award,
  TrendingUp,
  Code,
  Terminal,
  Cpu,
  GitCommit
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useEffect, useState } from "react";

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState(9);
  const [isLoading, setIsLoading] = useState(false);
  const [newCardsLoaded, setNewCardsLoaded] = useState<number[]>([]);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const values = [
    {
      icon: Shield,
      title: "Integrity",
      tags: ["Honesty", "Transparency", "Respect"],
      description: "We act with honesty, transparency, and respect in every interaction."
    },
    {
      icon: Award,
      title: "Excellence",
      tags: ["Precision", "Quality", "Reliability"],
      description: "We strive for the highest standards, ensuring precision and quality."
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      tags: ["Creativity", "Future-Ready", "Vision"],
      description: "We embrace change and creativity to deliver forward-thinking solutions."
    },
    {
      icon: Handshake,
      title: "Collaboration",
      tags: ["Teamwork", "Synergy", "Unity"],
      description: "We believe in the power of teamwork to achieve exceptional outcomes."
    },
    {
      icon: Zap,
      title: "Empowerment",
      tags: ["Growth", "Knowledge", "Support"],
      description: "We nurture growth by empowering our community through knowledge."
    },
    {
      icon: Leaf,
      title: "Sustainability",
      tags: ["Eco-Friendly", "Responsible", "Lasting"],
      description: "Committed to responsible practices that create lasting value."
    }
  ];

  const team = [
    {
      name: "Muhammad Usman",
      role: "CEO, Founder & Director",
      image: "/Usman CEO.jpeg",
      tag: "Visionary",
      qualifications: "Bachelor of Science in Civil Engineering",
      expertise: "Roads Designing, Wet & Dry Utilities, Bridges, Culverts, Earthworks, Grading, Civil 3D Models Preparations, Infraworks Models Preparations & BIM Modeling",
      experience: "15+ Years"
    },
    {
      name: "Muhammad Rizwan",
      role: "Managing Director",
      image: "/Trainers/Rizwan-director.jpeg",
      tag: "Strategist",
      qualifications: "Bachelor of Technology in Civil Engineering",
      expertise: "Roads Designing, Wet & Dry Utilities, Earthworks, Grading, Civil 3D Models Preparations",
      experience: "12+ Years"
    },
    {
      name: "Taimoor Sultan",
      role: "Technical Manager",
      image: "/Trainers/Taimoor Sultan leader ship.jpg",
      tag: "Manager",
      qualifications: "Master of Science in Civil Engineering",
      expertise: "Hydrology Design Expert, Roads Designing, Wet & Dry Utilities Designing, Civil 3D Models Preparations",
      experience: "10+ Years"
    },
    {
      name: "Muhammad Adil Nisar",
      role: "Software Engineer",
      image: "/Adil Nisar.png",
      tag: "Software Engineer",
      qualifications: "BS Computer Science",
      expertise: "Next JS, React Js, Nest JS, Node JS, Express, Postgress, MongoDB",
      experience: "2+ Years"
    },
    {
      name: "Ehsan ullah Harooni",
      role: "Structural Team Lead",
      image: "/Trainers/Ehsan-haroni.jpeg",
      tag: "Team Lead",
      qualifications: "Master of Science in Structural Engineering",
      expertise: "Structure Design Expert, Bridge Designing & Calculations Concrete Calculations, BBS Expert",
      experience: "10+ Years"
    },
    {
      name: "Zaman Ali Waseer",
      role: "Technical Director",
      image: "/Trainers/Zaman Ali Waseer .jpeg",
      tag: "Technical Lead",
      qualifications: "Bachelor of Science in Civil Engineering",
      expertise: "Hydrology Expert, Roads Designing, Wet & Dry Utilities, Bridges, Culverts, Earthworks, Grading, Civil 3D Models Preparations, Infraworks Models Preparations & BIM Modeling",
      experience: "18+ Years"
    },

    {
      name: "Muhammad Iqbal",
      role: "Survey Manager",
      image: "/Trainers/Iqbal.jpeg",
      tag: "Manager",
      qualifications: "Bachelor of Science in Civil Engineering",
      expertise: "Survey Drawing Expert, Roads & Utilities",
      experience: "10+ Years"
    },
    {
      name: "Muhammad Shafiq",
      role: "Senior BIM Instructor",
      image: "/Trainers/Muhammad-shafiq.jpeg",
      tag: "Expert",
      qualifications: "Revit MEP, Architecture & Structure Specialist",
      expertise: "Revit MEP, Architecture, Structure, BIM Coordination, Construction Documentation",
      experience: "15+ Years"
    },
    {
      name: "Fahad Aziz",
      role: "Senior Infrastructure Instructor",
      image: "/Trainers/fahad-aziz.jpeg",
      tag: "Specialist",
      qualifications: "Expert in CAD/BIM for Roads & Utilities",
      expertise: "AutoCAD, Civil 3D, BIM Workflows, Infrastructure Drafting, Roads & Utilities Design",
      experience: "10+ Years"
    },
    {
      name: "Husnain Raza",
      role: "Civil 3D Designer",
      image: "/Trainers/husnain-raza.jpeg",
      tag: "Expert",
      qualifications: "B-tech hons in civil engineering",
      expertise: "Road & Wet Utilities, Infrastructure (Road, Sewerage, Drainage, Water Supply)",
      experience: "12 Years"
    },
    // Dummy team members (to be replaced with actual data)
    {
      name: "Daniyal Khan",
      role: "Senior Trainer",
      image: "/Trainers/Daniyal Khan.jpeg",
      tag: "Specialist",
      expertise: "Advanced Engineering Concepts",
      experience: "10+ Years"
    },
    {
      name: "Nisar Khan",
      role: "Infrastructure Draftsman",
      image: "/Trainers/Nisar khan.jpeg",
      tag: "Expert",
      expertise: "Roads, Utilities & Structure Drawings",
      experience: "10 Years"
    },
    {
      name: "Aliza Khan",
      role: "Operational Manager",
      image: "/Trainers/Aliza khan.jpeg",
      tag: "Operational Manager",
      qualifications: "Bachelor of Science in Computer Science",
      expertise: "Graphic Designing, Social Media Management, Content Creation, Customer Sales Representative",
      experience: "3+ Years"
    },
    {
      name: "Sahar Shafqat",
      role: "CSR & Social Media Marketing Manager/Expert",
      image: "/Trainers/Sahar.jpeg",
      tag: "Marketing Expert",
      qualifications: "Master's Degree in Urdu Literature",
      expertise: "Customer Service Representative, Social Media Marketing, Content Creation, Meta Ads Specialist, AI Trainer",
      experience: "5+ Years"
    },
    {
      name: "Depali",
      role: "Lead Instructor",
      image: "/Trainers/Depali.jpeg",
      tag: "Mentor",
      expertise: "Curriculum Development",
      experience: "11+ Years"
    },
    {
      name: "Nadeem Ashraf",
      role: "Chief Draftsman",
      image: "/Trainers/Nadeem-Ashraf.jpeg",
      tag: "Expert",
      qualifications: "DEA (Diploma of Associate Engineer)",
      expertise: "Road and Infrastructure Utilities",
      experience: "11+ Years"
    },
    {
      name: "Muhammad Nasir",
      role: "Dry utilities Engineer",
      image: "/Trainers/Muhammad Nasir.jpeg",
      tag: "Expert",
      qualifications: "Bachelor of Science in Electrical Engineering",
      expertise: "Dry Utilities Expert, Civil 3D Models Prepration, Clashes Detections, Street Lighting Design & Calculations, ITS Services Models, MCC, Etisalat & DU Services Models, Electrical Models, MV LV Models, GIS.",
      experience: "15 Years"
    },
    {
      name: "Zia Ullah",
      role: "Digital Marketing Specialist",
      image: "/Trainers/zia.jpeg",
      tag: "Expert",
      qualifications: "BS Computer Science - University of Malakand",
      expertise: "Digital Marketing, Freelancing, IT Solutions",
      experience: "3+ Years"
    },
    {
      name: "Engr. Awais",
      role: "GIS Professional & Trainer",
      image: "/Trainers/Awais-gis.jpeg",
      tag: "Expert",
      qualifications: "Bsc Civil Engineering and MS RS & GIS",
      expertise: "Spatial Data Analysis, Mapping Solutions, ArcMap, Civil 3D, DGPS, Drone Surveying, Topographic Surveys",
      experience: "10 Years"
    }
  ];

  const handleLoadMore = () => {
    setIsLoading(true);

    // Simulate loading delay for smooth animation
    setTimeout(() => {
      const currentVisible = visibleCards;
      const newVisible = Math.min(visibleCards + 3, team.length);
      const newIndices = Array.from(
        { length: newVisible - currentVisible },
        (_, i) => currentVisible + i
      );

      setVisibleCards(newVisible);
      setNewCardsLoaded(newIndices);
      setIsLoading(false);

      // Clear the animation state after animation completes
      setTimeout(() => {
        setNewCardsLoaded([]);
      }, 600);
    }, 800);
  };

  const milestones = [
    { year: "2018", event: "v1.0: Initialization", description: "Smart Technical HUB Founded. Started with a vision to democratize education." },
    { year: "2019", event: "v1.5: Scaling Up", description: "Reached 10,000 Students. Our first major milestone achieved." },
    { year: "2020", event: "v2.0: Global Access", description: "Global Expansion. Expanded to serve students worldwide." },
    { year: "2022", event: "v2.5: Integration", description: "Industry Partnerships. Partnered with leading tech companies." },
    { year: "2023", event: "v3.0: Enterprise", description: "100+ Active Clients. Building trust with organizations worldwide." },
    { year: "2024", event: "v4.0: Next Gen", description: "1,000+ Active Learners. Continuing to grow and innovate." }
  ];

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/30">
      <Header />

      {/* Hero Section - Developer Arts Style */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Tech Background Grid */}
        <div className="absolute inset-0 z-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}>
        </div>

        {/* Floating Code Elements (Decorative) */}
        <div className="absolute top-20 right-10 opacity-10 hidden lg:block font-mono text-sm">
          <div className="text-primary">{'<System>'}</div>
          <div className="pl-4">{'status: "online"'}</div>
          <div className="pl-4">{'mode: "innovation"'}</div>
          <div className="text-primary">{'</System>'}</div>
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className={`max-w-4xl mx-auto text-center transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-8 border border-primary/20">
              <Terminal size={16} />
              <span className="text-sm font-medium font-mono">EST. 2018 // INITIALIZING_EXCELLENCE</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold mb-8 tracking-tight">
              Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">The Future</span>
            </h1>

            <p className="text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              We bridge the gap between <span className="text-foreground font-medium">complex engineering</span> and <span className="text-foreground font-medium">accessible education</span>, compiling a better world one project at a time.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section - Glassmorphism */}
      <section className="relative z-20 -mt-12 mb-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { icon: Code, label: "Premium Courses", value: "150+" },
              { icon: Users, label: "Active Students", value: "1,000+" },
              { icon: TrendingUp, label: "Success Rate", value: "95%" }
            ].map((stat, idx) => (
              <div key={idx} className="bg-background/80 backdrop-blur-md border border-border/50 p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group">
                <div className="flex items-center justify-between mb-4">
                  <stat.icon className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
                  <span className="text-4xl font-bold text-foreground">{stat.value}</span>
                </div>
                <p className="text-muted-foreground font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section - Blueprint Style */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute left-0 top-0 w-full h-full bg-secondary/30 -skew-y-3 transform origin-top-left z-0"></div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative">
                {/* Decorative borders looking like crop marks */}
                <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-primary"></div>
                <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-primary"></div>

                <div className="rounded-xl overflow-hidden shadow-2xl border border-border bg-card">
                  <img
                    src="/about-us.jpeg"
                    alt="Our Mission"
                    className="w-full min-h-[500px] object-cover hover:scale-105 transition-transform duration-700 block"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="flex items-center gap-3 mb-6">
                <Cpu className="text-primary w-6 h-6" />
                <h2 className="text-sm font-bold tracking-widest uppercase text-primary">Our Mission</h2>
              </div>
              <h3 className="text-3xl lg:text-5xl font-bold mb-8 leading-tight">
                Architecting <br />
                <span className="text-muted-foreground">Digital & Physical</span> <br />
                Solutions
              </h3>
              <div className="space-y-6 text-lg text-muted-foreground">
                <p>
                  We don't just teach; we build. From engineering consultancy to digital transformation, we operate at the intersection of theory and practice.
                </p>
                <ul className="space-y-4 mt-4">
                  {[
                    "Cutting-edge Engineering Consultancy",
                    "Advanced IT Infrastructure",
                    "Next-Gen Professional Training"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-foreground font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section - Core Kernel */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">Core Values</h2>
            <p className="text-xl text-muted-foreground">The principles that drive our success</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="group bg-secondary/20 border border-border hover:border-primary/50 rounded-xl p-1 transition-all duration-300 hover:shadow-lg"
              >
                <div className="bg-card rounded-lg p-6 h-full flex flex-col relative overflow-hidden">

                  <div className="mb-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <value.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold">{value.title}</h3>
                  </div>

                  <div className="mt-auto">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {value.tags.map((tag, i) => (
                        <span key={i} className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 bg-secondary rounded text-muted-foreground group-hover:text-primary group-hover:bg-primary/10 transition-colors">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section - Git Graph Style */}
      <section className="py-24 bg-secondary/10 border-y border-border/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3">
              <div className="sticky top-32">
                <div className="flex items-center gap-2 text-primary mb-4">
                  <GitCommit className="w-5 h-5" />
                  <span className="font-mono text-sm font-bold">CHANGELOG</span>
                </div>
                <h2 className="text-4xl font-bold mb-6">Version History</h2>
                <p className="text-muted-foreground text-lg mb-8">
                  Tracking our commits to excellence since day one. Every milestone is a merge request accepted by our community.
                </p>
                <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-bold hover:opacity-90 transition-opacity">
                  View Full Roadmap
                </button>
              </div>
            </div>

            <div className="lg:w-2/3">
              <div className="relative border-l-2 border-border ml-4 lg:ml-0 space-y-12">
                {milestones.map((milestone, index) => (
                  <div key={index} className="relative pl-12 group">
                    {/* Timeline Dot */}
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-background border-2 border-muted-foreground group-hover:border-primary group-hover:scale-125 transition-all"></div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-2">
                      <span className="font-mono text-primary font-bold text-sm bg-primary/10 px-2 py-1 rounded">
                        {milestone.year}
                      </span>
                      <h3 className="text-xl font-bold">{milestone.event}</h3>
                    </div>
                    <p className="text-muted-foreground">{milestone.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section - The Architects */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">Our Leadership</h2>
            <p className="text-xl text-muted-foreground">Building the vision, one block at a time</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.slice(0, visibleCards).map((member, index) => (
              <div
                key={index}
                className={`group relative bg-card rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 ${newCardsLoaded.includes(index)
                  ? 'animate-fadeInUp'
                  : ''
                  }`}
              >
                <div className="aspect-square overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                  <img
                    src={member.image}
                    alt={member.name}
                    className={`w-full h-full object-cover transition-transform duration-700 ${index === 3 ? 'scale-110 group-hover:scale-135 origin-top' : 'group-hover:scale-110'}`}
                    style={index === 2 ? { objectPosition: 'center top' } : index === 3 ? { objectPosition: 'top' } : {}}
                    loading="lazy"
                  />

                  {/* Hover Info */}
                  <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20">
                    <span className="inline-block px-2 py-0.5 bg-primary text-primary-foreground text-[10px] font-bold rounded mb-1">
                      {member.tag}
                    </span>
                    <p className="text-white/80 text-xs">
                      Leading with expertise and passion.
                    </p>
                  </div>
                </div>

                <div className="p-4 border-t border-border relative bg-card z-20">
                  <h3 className="text-base font-bold mb-0.5 group-hover:text-primary transition-colors truncate" title={member.name}>{member.name}</h3>
                  <p className="text-xs text-primary font-medium mb-3 truncate" title={member.role}>{member.role}</p>

                  <div className="space-y-2 pt-3 border-t border-border/50">
                    {member.qualifications && (
                      <div>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold mb-0.5">Qualifications</p>
                        <p className="text-xs text-foreground font-medium leading-tight line-clamp-2" title={member.qualifications}>{member.qualifications}</p>
                      </div>
                    )}
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold mb-0.5">Area of Expertise</p>
                      <p className="text-xs text-foreground font-medium leading-tight line-clamp-3" title={member.expertise}>{member.expertise}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold mb-0.5">Experience</p>
                      <p className="text-xs text-foreground font-medium">{member.experience}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          {visibleCards < team.length && (
            <div className="flex justify-center mt-12">
              <button
                onClick={handleLoadMore}
                disabled={isLoading}
                className="group relative px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl font-bold text-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-primary/50 hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              >
                {/* Animated background on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Button content */}
                <div className="relative flex items-center gap-3">
                  {isLoading ? (
                    <>
                      {/* Spinning loader */}
                      <div className="relative w-6 h-6">
                        <div className="absolute inset-0 border-3 border-primary-foreground/30 rounded-full"></div>
                        <div className="absolute inset-0 border-3 border-transparent border-t-primary-foreground rounded-full animate-spin"></div>
                      </div>
                      <span>Loading...</span>
                    </>
                  ) : (
                    <>
                      <span>Load More</span>
                      <div className="w-6 h-6 rounded-full bg-primary-foreground/20 flex items-center justify-center group-hover:rotate-90 transition-transform duration-300">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </div>
                    </>
                  )}
                </div>
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
