import { useMemo, useState } from "react";
import { Building2, GraduationCap } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CourseCard from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { itServicesData } from "@/data/itServicesData";
import { itServicesBenefits, itServicesStats } from "@/data/itServicesPageData";
import PageHero from "@/components/PageHero";
import StatsSection from "@/components/StatsSection";
import BenefitsSection from "@/components/BenefitsSection";
import CTASection from "@/components/CTASection";
import SearchSection from "@/components/SearchSection";
import SectionHeader from "@/components/SectionHeader";
import ExpertiseCard from "@/components/ExpertiseCard";

const ITServices = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <PageHero
        title="IT Services & Training"
        description="Master modern web development technologies and build production-ready applications with our comprehensive IT training programs"
        ctaLink="/contact"
      />

      <StatsSection stats={itServicesStats} />

      {/* Expertise Split Section */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Our Core Expertise"
            description="We combine deep technical knowledge with advanced pedagogical methods to deliver two distinct pillars of excellence."
            className="mb-16"
          />

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <ExpertiseCard
              icon={Building2}
              title="IT Services"
              description="Comprehensive IT solutions for complex projects. From web development to system architecture and implementation."
              features={[
                'Web & App Development',
                'System Architecture',
                'Cloud Solutions',
                'Project Management'
              ]}
              buttonText="Explore IT Services"
              buttonLink="/it-services-detail"
              accentColor="blue"
            />

            <ExpertiseCard
              icon={GraduationCap}
              title="IT Training Program"
              description="Industry-recognized certification programs and practical training designed to accelerate careers in technology."
              features={[
                'Corporate Training Solutions',
                'Software Mastery',
                'Career Development Bootcamps',
                'Live Project Experience'
              ]}
              buttonText="Explore Training Programs"
              buttonLink="/it-training"
              accentColor="amber"
            />
          </div>
        </div>
      </section>

      <BenefitsSection
        title="Why Choose Our IT Services?"
        description="We're committed to your success with comprehensive support and cutting-edge technology training"
        benefits={itServicesBenefits}
      />

      <CTASection
        title="Ready to Start Your Web Development Journey?"
        description="Get a free consultation with our expert team to discuss your learning goals and find the perfect IT training program."
        buttonText="Schedule Consultation"
        buttonLink="/contact"
      />

      <Footer />
    </div>
  );
};

export default ITServices;

