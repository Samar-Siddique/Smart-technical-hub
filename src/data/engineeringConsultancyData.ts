export interface EngineeringService {
  id: string;
  title: string;
  description: string;
  image: string;
  price: number;
  rating: number;
  students: number;
  duration: string;
  lessons: number;
  instructor: string;
  gallery?: string[];
  projects?: Project[];
  objectives?: string[];
  curriculum?: { module: string; topics: string[] }[];
  requirements?: string[];
}

export interface Project {
  title: string;
  images: string[];
  description?: string;
}

export const engineeringConsultancyData: EngineeringService[] = [
  {
    id: "ec1",
    title: "Architectural Designs",
    description: "Delivering innovative and functional architectural concepts that balance aesthetics, practicality, and regulatory compliance. We create high-performance buildings tailored to your vision, site condition, and project goals.",
    image: "/traning-images/11-Revit Architecture_01.png",
    price: 8000,
    rating: 4.9,
    students: 250,
    duration: "6-8 weeks",
    lessons: 60,
    instructor: "Expert Engineering Team",
    gallery: [
      "/traning-images/11-Revit Architecture_01.png",
      "/traning-images/23-Models Rendering_01.jpg",
      "/traning-images/08-Twinmotion_05.jpeg",
      "/traning-images/21-3DS Max Modeling_03.jpg"
    ]
  },
  {
    id: "ec2",
    title: "Exterior & Interior Designing",
    description: "Transforming spaces with modern, timeless, and sustainable design solutions. Our team crafts immersive interior environments and visually striking exteriors aligned with your brand, lifestyle, or project identity.",
    image: "/traning-images/23-Models Rendering_01.jpg",
    price: 7500,
    rating: 4.8,
    students: 220,
    duration: "5-7 weeks",
    lessons: 55,
    instructor: "Expert Engineering Team",
    gallery: [
      "/traning-images/23-Models Rendering_01.jpg",
      "/traning-images/21-3DS Max Modeling_03.jpg",
      "/traning-images/22-Sketchup_02.webp",
      "/traning-images/09-Lumion_01.webp"
    ]
  },
  {
    id: "ec3",
    title: "Roads Designing",
    description: "Specialized road design services including alignments, corridors, junctions, geometric layouts, and traffic considerations to ensure safe, efficient, and durable roadway networks.",
    image: "/traning-images/01-Civil 3D Roads Designing_02.jpg",
    price: 6500,
    rating: 4.9,
    students: 300,
    duration: "4-6 weeks",
    lessons: 50,
    instructor: "Expert Engineering Team",
    gallery: [],
    projects: [
      {
        title: "AL SUHAB REST AREA PROJECT (DESIGN)",
        images: [
          "/Projects/Road-design/AL SUHAB REST AREA PROJECT Design.jpeg",
          "/Projects/Road-design/AL SUHAB REST AREA PROJECT Draw.jpeg"
        ]
      },
      {
        title: "AL RAQYAB 2 AJMAN (DESIGN)",
        images: [
          "/Projects/Road-design/AL RAQYAB 2 AJMAN (DESIGN).jpeg",
          "/Projects/Road-design/AL RAQYAB 2 AJMAN (DESIGNS)..jpeg"
        ]
      },
      {
        title: "YAS VILLAS PROJECT",
        images: [
          "/Projects/Road-design/YAS VILLAS PROJECT.jpeg",
          "/Projects/Road-design/YAS VILLAS PROJECT..jpeg"
        ]
      },
      {
        title: "AL SALAMA UAQ BRIDGE SLIP ROADS PROJECT",
        images: [
          "/Projects/Road-design/AL SALAMA UAQ BRIDGE SLIP ROADS PROJECT.jpeg",
          "/Projects/Road-design/AL SALAMA UAQ BRIDGE SLIP ROADS PROJECT..jpeg"
        ]
      },
      {
        title: "AL WASIT INTERCHANGE ROAD MARKING",
        images: [
          "/Projects/Road-design/AL WASIT INTERCHANGE ROAD MARKING.jpeg",
          "/Projects/Road-design/AL WASIT INTERCHANGE ROAD MARKING..jpeg"
        ]
      },
      {
        title: "WADI AL HALA PROJECT FUJAIRAH",
        images: [
          "/Projects/Road-design/WADI AL HALA PROJECT FUJAIRAH.jpeg",
          "/Projects/Road-design/WADI AL HALA PROJECT FUJAIRAH..jpeg"
        ]
      },
      {
        title: "WADI AL ABADILLA PROJECT FUJAIRAH",
        images: [
          "/Projects/Road-design/WADI AL ABADILLA PROJECT FUJAIRAH.jpeg",
          "/Projects/Road-design/WADI AL ABADILLA PROJECT FUJAIRAH..jpeg"
        ]
      },
      {
        title: "SOUTH SECOND DUBAI PROJECT ROAD MARKING",
        images: [
          "/Projects/Road-design/SOUTH SECOND DUBAI PROJECT ROAD MARKING.jpeg",
          "/Projects/Road-design/SOUTH SECOND DUBAI PROJECT ROAD MARKING..jpeg"
        ]
      },
      {
        title: "Wadi Al Mai Bridge Masafi Fujairah",
        images: [
          "/Projects/Road-design/Wadi Al Mai Bridge Masafi Fujairah.jpeg",
          "/Projects/Road-design/Wadi Al Mai Bridge Masafi Fujairah..jpeg"
        ]
      }
    ],
    objectives: [
      "Complete road alignment design following international standards",
      "Geometric design for highways, urban roads, and intersections",
      "Traffic analysis and capacity planning",
      "Road safety audits and compliance with local regulations",
      "Detailed junction and interchange design",
      "Road marking and signage plans",
      "Pavement design and material specifications",
      "Integration with existing infrastructure and utilities"
    ],
    curriculum: [
      {
        module: "Project Assessment & Planning",
        topics: [
          "Site survey and topographic analysis",
          "Traffic studies and demand forecasting",
          "Design criteria and standards review",
          "Stakeholder consultation and requirements gathering"
        ]
      },
      {
        module: "Geometric Design",
        topics: [
          "Horizontal and vertical alignment design",
          "Cross-section development",
          "Superelevation and transition curves",
          "Sight distance analysis"
        ]
      },
      {
        module: "Junction & Interchange Design",
        topics: [
          "Roundabout and signalized intersection design",
          "Grade-separated interchanges",
          "Slip roads and ramp design",
          "Pedestrian and cyclist facilities"
        ]
      },
      {
        module: "Pavement & Drainage Design",
        topics: [
          "Pavement structure and material selection",
          "Road drainage and stormwater management",
          "Longitudinal and cross drainage",
          "Erosion control measures"
        ]
      },
      {
        module: "Documentation & Deliverables",
        topics: [
          "Construction drawings and specifications",
          "Quantity takeoffs and cost estimation",
          "Road safety audit reports",
          "As-built documentation"
        ]
      }
    ],
    requirements: [
      "Project site survey data and topographic information",
      "Traffic study reports (if available)",
      "Local authority design standards and regulations",
      "Utility mapping and existing infrastructure details",
      "Environmental and geotechnical reports (if applicable)"
    ]
  },
  {
    id: "ec4",
    title: "Wet Utilities Designing",
    description: "Comprehensive design for water supply, stormwater, wastewater networks, and irrigation systems. We ensure compliance with authorities while optimizing system efficiency and sustainability.",
    image: "/traning-images/02-Civil 3D Wet Utilities Designing_01.jpg",
    price: 7000,
    rating: 4.9,
    students: 280,
    duration: "5-7 weeks",
    lessons: 52,
    instructor: "Expert Engineering Team",
    gallery: [
      "/traning-images/02-Civil 3D Wet Utilities Designing_01.jpg",
      "/traning-images/13-Sewergems_02.jpg",
      "/traning-images/14-Watergems_01.webp",
      "/traning-images/16-InfoWater Pro_01.jpg"
    ]
  },
  {
    id: "ec5",
    title: "Dry Utilities Designing",
    description: "Expert planning and design of electrical networks, telecom systems, street lighting duct banks, and related infrastructure. Our solutions maximize serviceability while minimizing future maintenance challenges.",
    image: "/traning-images/03-Civil 3D Dry Utilities Designing_05.jpg",
    price: 6800,
    rating: 4.8,
    students: 240,
    duration: "4-6 weeks",
    lessons: 48,
    instructor: "Expert Engineering Team",
    gallery: [
      "/traning-images/03-Civil 3D Dry Utilities Designing_05.jpg",
      "/traning-images/32-Autocad Electrical_03.jpg",
      "/traning-images/05-Infraworks Modeling_01.avif",
      "/traning-images/06-Navisworks_01.jpg"
    ]
  },
  {
    id: "ec6",
    title: "Clashes Detection",
    description: "Advanced clash detection services using BIM technologies to identify and resolve conflicts between architectural, structural, and MEP disciplines—reducing rework, cost, and project delays.",
    image: "/traning-images/06-Navisworks_01.jpg",
    price: 5500,
    rating: 4.8,
    students: 200,
    duration: "3-5 weeks",
    lessons: 40,
    instructor: "Expert Engineering Team",
    gallery: [
      "/traning-images/06-Navisworks_01.jpg",
      "/traning-images/07-LOD 400 & LOD 500 Models Prepration_06.png",
      "/traning-images/11-Revit Architecture_01.png",
      "/traning-images/12-Revit Structure_01.jpg"
    ]
  },
  {
    id: "ec7",
    title: "LOD 400 & LOD 500 Civil 3D Models Preparations",
    description: "High-precision Civil 3D modeling up to LOD 500 for construction-ready documentation, fabrication, and digital twins. Perfect for infrastructure, roads, utilities, grading, and earthworks visualization.",
    image: "/traning-images/07-LOD 400 & LOD 500 Models Prepration_06.png",
    price: 9000,
    rating: 4.9,
    students: 320,
    duration: "7-9 weeks",
    lessons: 65,
    instructor: "Expert Engineering Team",
  },
  {
    id: "ec8",
    title: "COBie Implementations",
    description: "Complete COBie implementation services to support facility management, asset tracking, and lifecycle planning—ensuring seamless data flow from design to operations.",
    image: "/traning-images/06-Navisworks_01.jpg",
    price: 6000,
    rating: 4.7,
    students: 180,
    duration: "4-6 weeks",
    lessons: 45,
    instructor: "Expert Engineering Team",
  },
  {
    id: "ec9",
    title: "Hardscapes",
    description: "Detailed hardscape planning including pavements, walkways, plazas, retaining walls, street furniture, and urban elements built to enhance the durability and usability of outdoor environments.",
    image: "/traning-images/17-Infrastructure Draftsman_03.webp",
    price: 5000,
    rating: 4.8,
    students: 160,
    duration: "3-5 weeks",
    lessons: 38,
    instructor: "Expert Engineering Team",
  },
  {
    id: "ec10",
    title: "Softscapes",
    description: "Expert softscape design integrating planting schemes, soil preparation, green areas, and ecological planning to create vibrant and sustainable outdoor spaces.",
    image: "/traning-images/22-Sketchup_02.webp",
    price: 4800,
    rating: 4.7,
    students: 150,
    duration: "3-4 weeks",
    lessons: 35,
    instructor: "Expert Engineering Team",
  },
  {
    id: "ec11",
    title: "Landscapes",
    description: "End-to-end landscape design delivering harmonious, sustainable, and visually stunning outdoor environments for residential, commercial, and urban development projects.",
    image: "/traning-images/22-Sketchup_02.webp",
    price: 7200,
    rating: 4.9,
    students: 260,
    duration: "5-7 weeks",
    lessons: 58,
    instructor: "Expert Engineering Team",
  },
  {
    id: "ec12",
    title: "Project Model Presentation",
    description: "High-quality 3D project presentations, walkthroughs, animations, and visualization models that bring your design to life and enhance client understanding and approvals.",
    image: "/traning-images/08-Twinmotion_05.jpeg",
    price: 6500,
    rating: 4.8,
    students: 230,
    duration: "4-6 weeks",
    lessons: 50,
    instructor: "Expert Engineering Team",
  },
  {
    id: "ec13",
    title: "Earthworks Calculation",
    description: "Accurate cut-fill analysis, mass grading studies, and earthworks optimization to reduce construction cost and support efficient site preparation planning.",
    image: "/traning-images/01-Civil 3D Roads Designing_02.jpg",
    price: 4500,
    rating: 4.8,
    students: 190,
    duration: "2-4 weeks",
    lessons: 32,
    instructor: "Expert Engineering Team",
  },
  {
    id: "ec14",
    title: "Grading",
    description: "Professional grading design ensuring proper slopes, drainage, and site stability—covering roads, plots, landscapes, and large infrastructure projects.",
    image: "/traning-images/01-Civil 3D Roads Designing_02.jpg",
    price: 5200,
    rating: 4.9,
    students: 210,
    duration: "3-5 weeks",
    lessons: 42,
    instructor: "Expert Engineering Team",
  },
  {
    id: "ec15",
    title: "Structural Designs & Calculations",
    description: "Robust structural engineering services including analysis, design, and calculations for concrete, steel, timber, and composite structures. Safe, compliant, and cost-effective solutions.",
    image: "/traning-images/12-Revit Structure_01.jpg",
    price: 8500,
    rating: 4.9,
    students: 290,
    duration: "6-8 weeks",
    lessons: 62,
    instructor: "Expert Engineering Team",
  },
  {
    id: "ec16",
    title: "Infrastructure Designs",
    description: "Full-scope infrastructure design covering utilities, roads, drainage, electrical networks, transportation systems, and public realm development, meeting international engineering standards.",
    image: "/traning-images/17-Infrastructure Draftsman_03.webp",
    price: 9500,
    rating: 4.9,
    students: 350,
    duration: "8-10 weeks",
    lessons: 70,
    instructor: "Expert Engineering Team",
  },
  {
    id: "ec17",
    title: "Street Lighting Designs & Calculations",
    description: "Tailored street lighting layouts and lux calculations ensuring safety, visibility, and energy efficiency for urban, residential, and highway projects.",
    image: "/traning-images/03-Civil 3D Dry Utilities Designing_05.jpg",
    price: 4000,
    rating: 4.7,
    students: 140,
    duration: "2-3 weeks",
    lessons: 28,
    instructor: "Expert Engineering Team",
  },
  {
    id: "ec18",
    title: "Hydrology Study",
    description: "Detailed hydrological assessments including rainfall analysis, flood modeling, surface water management, and stormwater planning for sustainable and risk-free development.",
    image: "/traning-images/34-Storm Water & Sanitary Analysis_02.jpg",
    price: 5800,
    rating: 4.8,
    students: 200,
    duration: "4-5 weeks",
    lessons: 46,
    instructor: "Expert Engineering Team",
  },
  {
    id: "ec19",
    title: "Quantity Surveying",
    description: "End-to-end QS services—BOQs, cost estimation, cost control, variations assessment, and value engineering—to ensure your project remains on time and within budget.",
    image: "/traning-images/26-Quantity Surveying_02.jpg",
    price: 6200,
    rating: 4.9,
    students: 270,
    duration: "4-6 weeks",
    lessons: 54,
    instructor: "Expert Engineering Team",
  },
  {
    id: "ec20",
    title: "Quality Control Services",
    description: "Professional QC services ensuring material compliance, construction standards, and execution accuracy. We help maintain quality at every project stage to surpass client expectations.",
    image: "/traning-images/27-QAQC_01.jpg",
    price: 5500,
    rating: 4.8,
    students: 240,
    duration: "3-5 weeks",
    lessons: 44,
    instructor: "Expert Engineering Team",
  },
];

