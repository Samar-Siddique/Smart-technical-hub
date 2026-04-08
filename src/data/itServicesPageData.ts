import { Code2, Users, Award, Rocket, BookOpen, Briefcase, LucideIcon } from "lucide-react";

interface Stat {
    value: string;
    label: string;
    description: string;
}

interface Benefit {
    icon: LucideIcon;
    title: string;
    description: string;
}


export const itServicesStats: Stat[] = [
    {
        value: "3,250+",
        label: "Students Trained",
        description: "Professionals upskilled in web development"
    },
    {
        value: "95%",
        label: "Job Placement",
        description: "Graduates employed within 6 months"
    },
    {
        value: "120+",
        label: "Hours of Content",
        description: "Comprehensive hands-on training"
    },
    {
        value: "4.9/5",
        label: "Average Rating",
        description: "Based on student feedback"
    }
];

export const itServicesBenefits: Benefit[] = [
    {
        icon: Code2,
        title: "Industry-Standard Curriculum",
        description: "Learn the latest web development technologies used by top companies worldwide, including React, Next.js, Node.js, and MongoDB."
    },
    {
        icon: Users,
        title: "Expert Instructors",
        description: "Learn from experienced developers with years of real-world experience building production applications."
    },
    {
        icon: BookOpen,
        title: "Hands-On Projects",
        description: "Build real-world applications and create a portfolio that showcases your skills to potential employers."
    },
    {
        icon: Award,
        title: "Certification",
        description: "Receive industry-recognized certificates upon completion to validate your skills and boost your career."
    },
    {
        icon: Rocket,
        title: "Career Support",
        description: "Get job placement assistance, resume reviews, and interview preparation to launch your web development career."
    },
    {
        icon: Briefcase,
        title: "Flexible Learning",
        description: "Study at your own pace with lifetime access to course materials and regular updates to keep content current."
    }
];
