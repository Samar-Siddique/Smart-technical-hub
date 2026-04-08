import { Users, BookOpen, Award, Star, TrendingUp } from "lucide-react";

export const homeStats = [
    {
        icon: Users,
        value: "1,000+",
        numericValue: 1000,
        suffix: "+",
        label: "Active Students",
        detail: "Learning with practical engineering playbooks"
    },
    {
        icon: BookOpen,
        value: "150+",
        numericValue: 150,
        suffix: "+",
        label: "Online Courses",
        detail: "Fresh curricula designed with industry partners"
    },
    {
        icon: Award,
        value: "50+",
        numericValue: 50,
        suffix: "+",
        label: "Expert Instructors",
        detail: "Mentors shipping real-world projects every quarter"
    },
    {
        icon: Star,
        value: "4.8",
        numericValue: 4.8,
        decimals: 1,
        label: "Average Rating",
        detail: "Trusted by clients, students, and partners worldwide"
    },
];

export const homeTrainingPrograms = [
    {
        title: "Professional Certification Programs",
        description: "Industry-recognized certifications to boost your career",
        icon: Award,
    },
    {
        title: "Corporate Training Solutions",
        description: "Customized training programs for your organization",
        icon: TrendingUp,
    },
    {
        title: "Bootcamp Intensives",
        description: "Accelerated learning programs for rapid skill development",
        icon: BookOpen,
    },
];

export interface Review {
    id: number;
    rating: number;
    text: string;
    name: string;
    title: string;
    avatar: string;
}

export const homeReviews: Review[] = [
    {
        id: 1,
        rating: 5,
        text: "The Full Stack Web Development course was a game-changer. I learned everything from React to Node.js, and now I'm working as a Junior Developer in Dubai.",
        name: "Hassan Al Mulla",
        title: "Junior Web Developer",
        avatar: "/reviews/review1.png"
    },
    {
        id: 2,
        rating: 5,
        text: "Smart Technical HUB provided excellent training in Civil 3D. The practical projects helped me understand road design concepts deeply.",
        name: "Zainab Al Aziz",
        title: "Civil Engineer",
        avatar: "/reviews/review2.png"
    },
    {
        id: 3,
        rating: 5,
        text: "I highly recommend the Digital Marketing course. It covered everything from SEO to social media ads, helping me grow my family business.",
        name: "Yousif Al Balooshi",
        title: "Marketing Manager",
        avatar: "/reviews/review3.png"
    },
    {
        id: 4,
        rating: 5,
        text: "The IT Support technician training was very hands-on. I learned how to troubleshoot real-world issues and secured a job at a top tech firm.",
        name: "Mariam Al Teneiji",
        title: "IT Support Specialist",
        avatar: "/reviews/review4.png"
    },
    {
        id: 5,
        rating: 5,
        text: "Excellent instructors and a great learning environment. The Networking course cleared all my doubts about CCNA concepts.",
        name: "Salem Al Ghafli",
        title: "Network Engineer",
        avatar: "/reviews/review1.png"
    },
    {
        id: 6,
        rating: 5,
        text: "The WaterGEMS training was exceptional. I learned how to model complex water distribution networks and optimize pump operations for my municipal projects.",
        name: "Huda Al Matroushi",
        title: "Water Resources Engineer",
        avatar: "/reviews/review2.png"
    },
    {
        id: 7,
        rating: 5,
        text: "As a fresh graduate, the Structural Analysis course gave me the practical skills I lacked. STAAD.Pro and ETABS training was top-notch.",
        name: "Faisal Al Ketbi",
        title: "Structural Engineer",
        avatar: "/reviews/review3.png"
    },
    {
        id: 8,
        rating: 5,
        text: "SewerGEMS training helped me master sanitary and combined sewer modeling. The instructors explained the hydraulic concepts and software tools perfectly.",
        name: "Nora Al Jaber",
        title: "Infrastructure Engineer",
        avatar: "/reviews/review4.png"
    },
    {
        id: 9,
        rating: 5,
        text: "Mastering Primavera P6 through this course was the best career move. I can now manage large-scale construction schedules with confidence and precision.",
        name: "Majid Al Suwaidi",
        title: "Planning Engineer",
        avatar: "/reviews/review1.png"
    },
    {
        id: 10,
        rating: 5,
        text: "I took the Quantity Surveying course and it was very detailed. The estimation techniques I learned are directly applicable to my job.",
        name: "Shamsa Al Otaiba",
        title: "Quantity Surveyor",
        avatar: "/reviews/review2.png"
    },
    {
        id: 11,
        rating: 5,
        text: "The Cloud Computing fundamentals course explained AWS and Azure concepts very clearly. A must-take for anyone interested in the cloud.",
        name: "Khalid Al Qubaisi",
        title: "Cloud Aspirant",
        avatar: "/reviews/review3.png"
    },
    {
        id: 12,
        rating: 5,
        text: "The Highway Design course using Civil 3D was comprehensive. It covered alignment, profile, and corridor design in detail, exactly what I needed for my job.",
        name: "Hessa Al Falasi",
        title: "Highway Engineer",
        avatar: "/reviews/review4.png"
    },
    {
        id: 13,
        rating: 5,
        text: "The AutoCAD Architecture course was comprehensive. From 2D drafting to 3D modeling, the instructor covered everything patiently.",
        name: "Tariq Al Hamad",
        title: "Architect",
        avatar: "/reviews/review1.png"
    },
    {
        id: 14,
        rating: 5,
        text: "The Advanced Structural Analysis training with ETABS and SAFE was outstanding. It helped me understand high-rise building design nuances.",
        name: "Muna Al Haddad",
        title: "Structural Designer",
        avatar: "/reviews/review2.png"
    },
    {
        id: 15,
        rating: 5,
        text: "The Revit MEP training was excellent. I can now confidently model mechanical and electrical systems for building projects.",
        name: "Jasim Al Ali",
        title: "MEP Engineer",
        avatar: "/reviews/review3.png"
    },
    {
        id: 16,
        rating: 5,
        text: "Learning StormCAD for storm sewer design was a great experience. The course practicals on hydrology and hydraulic analysis were very beneficial.",
        name: "Layla Al Khaja",
        title: "Hydraulic Engineer",
        avatar: "/reviews/review4.png"
    },
    {
        id: 17,
        rating: 5,
        text: "The Python Programming course was very well-structured. The instructor made complex coding concepts easy to understand.",
        name: "Nasser Al Dhaheri",
        title: "Python Developer",
        avatar: "/reviews/review1.png"
    },
    {
        id: 18,
        rating: 5,
        text: "Learning 3ds Max here was a great decision. I can now create photorealistic architectural visualizations for my clients.",
        name: "Ebtisam Al Raisi",
        title: "3D Visualizer",
        avatar: "/reviews/review2.png"
    },
    {
        id: 19,
        rating: 5,
        text: "The Cyber Security basics course opened my eyes to the importance of network security. The labs were very interesting.",
        name: "Waleed Al Yassi",
        title: "Security Analyst",
        avatar: "/reviews/review3.png"
    },
    {
        id: 20,
        rating: 5,
        text: "Smart Technical HUB is the best place for technical training. Their support team is very helpful and the curriculum is up-to-date.",
        name: "Asma Al Janahi",
        title: "Software IT Graduate",
        avatar: "/reviews/review4.png"
    }
];
