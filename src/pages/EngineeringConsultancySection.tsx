import { useMemo } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import CourseCard from "@/components/CourseCard";
import { engineeringConsultancyData } from "@/data/engineeringConsultancyData";

export function EngineeringConsultancySection() {
  const featuredServices = useMemo(() => engineeringConsultancyData.slice(0, 3), []);

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 px-0 sm:px-0">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Engineering Consultancy Services</h2>
          <p className="text-xl text-muted-foreground">
            Expert engineering solutions tailored to your project needs
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
          {featuredServices.map((service) => (
            <CourseCard key={service.id} {...service} basePath="engineering-consultancy" />
          ))}
        </div>
        <div className="text-center">
          <Link to="/engineering-consultancy">
            <Button variant="gradient" size="lg">
              View All Consultancy Services <ArrowRight className="ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
