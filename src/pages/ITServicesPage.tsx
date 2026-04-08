
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
    Server,
    Code,
    Cloud,
    Settings,
    CheckCircle2,
    Wifi,
    Monitor,
    Headphones,
    Database,
    Shield,
    Globe,
    HardDrive,
    ArrowLeft
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import SectionHeader from "@/components/SectionHeader";

const ITServicesPage = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const services = [
        {
            icon: Server,
            title: "IT Infrastructure Setup & Management",
            description: "Complete office IT setup and infrastructure optimization including server rooms, workstations, and structured cabling.",
            image: "/IT-Services/IT-Infrastructure.jpeg",
            features: [
                "Complete office IT setup",
                "Server room & rack setup",
                "Workstation installation",
                "Network device setup",
                "Structured cabling",
                "Power & UPS setup",
                "IT asset deployment",
                "System configuration",
                "Infrastructure optimization",
                "Annual maintenance contract (AMC)"
            ]
        },
        {
            icon: Wifi,
            title: "Network Solutions",
            description: "Comprehensive LAN, WAN, and Wi-Fi configurations ensuring secure and reliable connectivity.",
            image: "/IT-Services/Networking.jpeg",
            features: [
                "LAN & WAN setup",
                "Wi-Fi installation",
                "Router & Switch configuration",
                "VPN setup",
                "Network security setup",
                "Network monitoring",
                "Network troubleshooting",
                "Structured cabling"
            ]
        },
        {
            icon: Monitor,
            title: "Hardware Installation & Maintenance",
            description: "Expert installation and maintenance of PCs, laptops, and peripherals with preventive care.",
            image: "/IT-Services/Hardware-installation.jpeg",
            features: [
                "PC & Laptop setup",
                "Printer/scanner installation",
                "Component upgrades (RAM/SSD)",
                "Diagnostics & System cleaning",
                "Thermal paste replacement",
                "Hardware repair",
                "Preventive maintenance",
                "On-site hardware support"
            ]
        },
        {
            icon: Headphones,
            title: "IT Helpdesk & Technical Support",
            description: "Responsive remote and on-site support for software, network, and device issues.",
            image: "/IT-Services/IT-help-desk.jpeg",
            features: [
                "Remote troubleshooting",
                "On-site technical support",
                "Software issue resolution",
                "Network issue support",
                "Email configuration",
                "Device setup assistance",
                "Performance optimization",
                "Emergency tech support"
            ]
        },
        {
            icon: Server,
            title: "Server Setup & Administration",
            description: "Robust server configuration for Windows and Linux environments, including virtualization and monitoring.",
            image: "/IT-Services/server-setup.jpeg",
            features: [
                "Windows & Linux server setup",
                "Active directory setup",
                "File server setup",
                "DNS & DHCP configuration",
                "VPS & Virtualization setup",
                "Server monitoring",
                "Server maintenance"
            ]
        },
        {
            icon: Globe,
            title: "Website Development & Maintenance",
            description: "Professional website development with ongoing maintenance, security, and speed optimization.",
            image: "/IT-Services/webdevelopment.jpeg",
            features: [
                "Business website development",
                "E-commerce website",
                "Website speed optimization",
                "Website security setup",
                "Monthly maintenance",
                "Content updates",
                "Domain/hosting integration",
                "Backup & restore service"
            ]
        },
        {
            icon: Database,
            title: "Backup, Storage & Disaster Recovery",
            description: "Secure data protection strategies with local, cloud, and hybrid backup solutions.",
            image: "/IT-Services/Backup-storage.jpeg",
            features: [
                "Local & Cloud backup setup",
                "Hybrid backup solution",
                "NAS/SAN installation",
                "Auto-backup configuration",
                "Backup restore service",
                "Data protection solutions",
                "Disaster recovery planning",
                "Storage expansion"
            ]
        },
        {
            icon: Shield,
            title: "Software Installation & Optimization",
            description: "Complete software lifecycle management from installation and updates to performance boosting.",
            image: "/IT-Services/software-installation-system-optimization.jpeg",
            features: [
                "Windows & Software installation",
                "Licensed software setup",
                "Drivers installation",
                "System updates",
                "Antivirus installation",
                "Performance boosting",
                "Cleanup & optimization",
                "Software troubleshooting"
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-background font-sans selection:bg-primary/30">
            <Header />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-br from-black to-slate-900">
                {/* Tech Background Grid */}
                <div className="absolute inset-0 z-0 opacity-[0.03]"
                    style={{
                        backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
                        backgroundSize: '40px 40px'
                    }}>
                </div>

                {/* Floating Code Elements */}
                <div className="absolute top-20 right-10 opacity-10 hidden lg:block font-mono text-sm">
                    <div className="text-primary">{'<System>'}</div>
                    <div className="pl-4">{'status: "online"'}</div>
                    <div className="pl-4">{'services: "active"'}</div>
                    <div className="text-primary">{'</System>'}</div>
                </div>

                <div className="container mx-auto px-4 lg:px-8 relative z-10">
                    {/* Back Button */}
                    <div className="mb-3">
                        <Link to="/it-services" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors group">
                            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform text-[#ffff]" />
                            <span className="font-medium text-[#ffff]">Back</span>
                        </Link>
                    </div>

                    <div className={`max-w-4xl mx-auto text-center transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-8 border border-primary/20">
                            <Server size={16} />
                            <span className="text-sm font-medium font-mono">EST. 2018 // COMPREHENSIVE_IT_SOLUTIONS</span>
                        </div>

                        <h1 className="text-5xl lg:text-7xl font-bold mb-8 tracking-tight">
                            <span className="text-white">IT </span><span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500">Services</span>
                        </h1>

                        <p className="text-xl lg:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
                            Comprehensive technology solutions tailored to your business needs. From infrastructure setup to software maintenance.
                        </p>
                    </div>
                </div>
            </section>

            {/* Services Grid Section */}
            <section className="py-24 bg-background transition-colors duration-300">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader
                        title="Our Core Services"
                        description="End-to-end IT support and infrastructure management"
                        className="mb-16"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map((service, index) => {
                            const Icon = service.icon;
                            return (
                                <div
                                    key={index}
                                    className="group relative bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-border flex flex-col h-full"
                                >
                                    {/* Image Side - Reduced Height */}
                                    <div className="relative h-48 overflow-hidden flex-shrink-0">
                                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10"></div>
                                        <img
                                            src={service.image}
                                            alt={service.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                        {/* Icon Overlay - Compact */}
                                        <div className="absolute top-4 left-4 z-20 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-card/90 backdrop-blur-sm shadow-md text-primary">
                                            <Icon className="w-6 h-6" />
                                        </div>
                                    </div>

                                    {/* Content Side - Reduced Padding */}
                                    <div className="p-5 flex flex-col flex-grow bg-card relative">
                                        {/* Title - Fixed Height for alignment */}
                                        <h3 className="text-lg font-bold mb-3 text-card-foreground group-hover:text-primary transition-colors min-h-[3.5rem] flex items-end">
                                            {service.title}
                                        </h3>

                                        {/* Description - Fixed Height for alignment */}
                                        <p className="text-muted-foreground mb-4 text-sm leading-relaxed h-[4.5rem] overflow-hidden">
                                            {service.description}
                                        </p>

                                        {/* Compact 2-Col Grid for Features */}
                                        <div className="grid grid-cols-2 gap-x-2 gap-y-2">
                                            {service.features.map((feature, idx) => (
                                                <div key={idx} className="flex items-start gap-2">
                                                    <CheckCircle2 className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                                                    <span className="text-xs lg:text-sm font-medium text-muted-foreground leading-tight">{feature}</span>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="mt-auto pt-4 border-t border-border border-dashed">
                                            <Link to="/contact">
                                                <Button className="w-full gap-2 group/btn" variant="outline">
                                                    Get Service
                                                    <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                                                </Button>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div >
            </section >

            {/* Process Section */}
            <section className="py-24 bg-background transition-colors duration-300">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeader
                        title="Our Workflow"
                        description="How we deliver excellence in every project"
                        className="mb-16"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { step: "01", title: "Consultation", desc: "Understanding your specific needs and infrastructure requirements." },
                            { step: "02", title: "Strategy", desc: "Designing a comprehensive solution tailored to your goals." },
                            { step: "03", title: "Implementation", desc: "Executing the plan with precision and best industry practices." },
                            { step: "04", title: "Support", desc: "Providing ongoing maintenance and localized support." }
                        ].map((process, index) => (
                            <div key={index} className="relative p-8 bg-card rounded-2xl border border-border hover:border-amber-500/30 transition-colors group">
                                <span className="text-5xl font-black text-muted/30 absolute top-4 right-4 group-hover:text-amber-500/10 transition-colors">{process.step}</span>
                                <h3 className="text-xl font-bold mb-3 relative z-10 text-card-foreground">{process.title}</h3>
                                <p className="text-muted-foreground relative z-10 text-sm leading-relaxed">{process.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section >

            <CTASection
                title="Ready to Upgrade Your Infrastructure?"
                description="Get a free consultation with our expert team to discuss your IT needs and find the perfect solution."
                buttonText="Schedule Free Consultation"
                buttonLink="/contact"
            />

            <Footer />
        </div >
    );
};

export default ITServicesPage;
