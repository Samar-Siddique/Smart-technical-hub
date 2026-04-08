// import { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Code2, Cloud, Shield, BarChart3, Zap, TrendingUp, ArrowRight, Lightbulb } from "lucide-react";

// export function ITServicesSection() {
//   const [hoveredId, setHoveredId] = useState<number | null>(null)

//   const services = [
//     {
//       id: 1,
//       icon: Code2,
//       title: "Custom Software Development",
//       description: "Tailor-made solutions that transform your vision into powerful digital products.",
//       highlight: "Full-Stack Solutions",
//       benefits: ["Web & Mobile Apps", "API Development", "Legacy Modernization"],
//       accentColor: "from-blue-500 via-blue-600 to-blue-700",
//       bgColor: "bg-blue-500/10",
//     },
//     {
//       id: 2,
//       icon: Cloud,
//       title: "Cloud Infrastructure & DevOps",
//       description: "Seamless cloud migration and continuous deployment at enterprise scale.",
//       highlight: "99.9% Uptime",
//       benefits: ["Multi-Cloud Setup", "Infrastructure as Code", "Auto-Scaling"],
//       accentColor: "from-cyan-500 via-cyan-600 to-cyan-700",
//       bgColor: "bg-cyan-500/10",
//     },
//     {
//       id: 3,
//       icon: Shield,
//       title: "Cybersecurity Services",
//       description: "Protect your digital assets with advanced threat detection and prevention.",
//       highlight: "Zero-Trust Architecture",
//       benefits: ["Security Audits", "Penetration Testing", "Compliance"],
//       accentColor: "from-red-500 via-red-600 to-red-700",
//       bgColor: "bg-red-500/10",
//     },
//     {
//       id: 4,
//       icon: BarChart3,
//       title: "Data Analytics & BI",
//       description: "Turn raw data into competitive advantage with intelligent analytics.",
//       highlight: "Real-Time Insights",
//       benefits: ["Custom Dashboards", "Predictive Analytics", "Data Warehousing"],
//       accentColor: "from-purple-500 via-purple-600 to-purple-700",
//       bgColor: "bg-purple-500/10",
//     },
//     {
//       id: 5,
//       icon: Zap,
//       title: "Performance Optimization",
//       description: "Accelerate your systems and maximize efficiency across all platforms.",
//       highlight: "300% Faster",
//       benefits: ["Code Optimization", "Database Tuning", "Caching Strategies"],
//       accentColor: "from-amber-500 via-amber-600 to-amber-700",
//       bgColor: "bg-amber-500/10",
//     },
//     {
//       id: 6,
//       icon: TrendingUp,
//       title: "Technical Consulting",
//       description: "Strategic guidance on technology decisions and digital transformation.",
//       highlight: "15+ Years Experience",
//       benefits: ["Architecture Review", "Tech Stack Selection", "Roadmap Planning"],
//       accentColor: "from-green-500 via-green-600 to-green-700",
//       bgColor: "bg-green-500/10",
//     },
//   ]

//   return (
//     <section className="py-20 px-4 md:px-8 lg:px-12 bg-[#12121b]">
//       <div className="max-w-7xl mx-auto">
//         <div className="text-center mb-16">
//           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
//             <Lightbulb className="w-4 h-4 text-amber-400" />
//             <span className="text-sm font-medium text-gray-300">Modern Tech Solutions</span>
//           </div>
//           <h2 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">Enterprise IT Services</h2>
//           <p className="text-lg text-gray-400 max-w-2xl mx-auto">
//             Cutting-edge technology solutions designed to accelerate your business growth and digital transformation
//           </p>
//         </div>

//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
//           {services.map((service) => {
//             const IconComponent = service.icon
//             const isHovered = hoveredId === service.id

//             return (
//               <div
//                 key={service.id}
//                 onMouseEnter={() => setHoveredId(service.id)}
//                 onMouseLeave={() => setHoveredId(null)}
//                 className="group relative"
//               >
//                 {/* Glowing background effect on hover */}
//                 {isHovered && (
//                   <div
//                     className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${service.accentColor} opacity-20 blur-xl -z-10 transition-all duration-300`}
//                   ></div>
//                 )}

//                 {/* Main Card */}
//                 <div
//                   className={`relative h-full rounded-2xl border border-white/10 backdrop-blur-sm transition-all duration-300 ${
//                     isHovered ? "bg-white/10 border-white/20 shadow-2xl" : "bg-white/5 hover:bg-white/8"
//                   }`}
//                 >
//                   {/* Top accent bar */}
//                   <div className={`h-1 w-full rounded-t-2xl bg-gradient-to-r ${service.accentColor}`}></div>

//                   <div className="p-8">
//                     {/* Icon with gradient background */}
//                     <div
//                       className={`inline-block p-4 rounded-xl mb-6 transition-all duration-300 ${
//                         service.bgColor
//                       } ${isHovered ? "scale-110" : "scale-100"}`}
//                     >
//                       <IconComponent className="w-6 h-6 text-white" />
//                     </div>

//                     {/* Highlight badge */}
//                     <div className="inline-block px-3 py-1 rounded-full bg-white/10 mb-4">
//                       <span className="text-xs font-semibold text-amber-300">{service.highlight}</span>
//                     </div>

//                     {/* Title */}
//                     <h3 className="text-xl font-bold text-white mb-3 group-hover:text-amber-300 transition-colors">
//                       {service.title}
//                     </h3>

//                     {/* Description */}
//                     <p className="text-gray-400 text-sm mb-6 leading-relaxed">{service.description}</p>

//                     {/* Benefits list */}
//                     <div className="space-y-3 mb-8">
//                       {service.benefits.map((benefit, idx) => (
//                         <div
//                           key={idx}
//                           className="flex items-center gap-3 text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-all duration-300"
//                           style={{ transitionDelay: `${idx * 50}ms` }}
//                         >
//                           <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 flex-shrink-0" />
//                           {benefit}
//                         </div>
//                       ))}
//                     </div>

//                     {/* CTA Button */}
//                     <Button
//                       className={`w-full group/btn transition-all duration-300 ${
//                         isHovered
//                           ? "bg-gradient-to-r from-amber-400 to-amber-500 text-black hover:shadow-lg hover:shadow-amber-400/50"
//                           : "bg-white/10 text-white hover:bg-white/20 border border-white/20"
//                       }`}
//                     >
//                       <span>Explore</span>
//                       <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
//                     </Button>
//                   </div>
//                 </div>
//               </div>
//             )
//           })}
//         </div>

//         <div className="relative rounded-3xl border border-white/10 bg-gradient-to-r from-amber-500/20 via-transparent to-blue-500/20 backdrop-blur-sm p-12 text-center">
//           <div className="absolute inset-0 bg-gradient-to-r from-amber-400/10 to-blue-400/10 rounded-3xl blur-2xl -z-10" />

//           <h3 className="text-3xl font-bold text-white mb-4">Ready to Transform Your Business?</h3>
//           <p className="text-gray-300 mb-8 max-w-xl mx-auto">
//             Get a free consultation with our expert team to discuss your specific needs and find the perfect solution.
//           </p>
//           <Button
//             size="lg"
//             className="bg-gradient-to-r from-amber-400 to-amber-500 text-black font-bold hover:shadow-lg hover:shadow-amber-400/50"
//           >
//             Schedule Consultation
//           </Button>
//         </div>
//       </div>
//     </section>
//   )
// }
