import { memo } from "react";
import { Star, Clock, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import OptimizedImage from "./OptimizedImage";

interface CourseCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  price: number;
  rating: number;
  students: number;
  duration: string;
  lessons?: number;
  instructor: string;
  basePath?: string;
}

const CourseCard = memo(({
  id,
  title,
  description,
  image,
  price,
  rating,
  students,
  duration,
  lessons = 0,
  instructor,
  basePath = "courses",
}: CourseCardProps) => {
  return (
    <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col h-full">
      <div className="relative overflow-hidden h-48">
        <OptimizedImage
          src={image}
          alt={title}
          loading="lazy"
          objectFit="cover"
          className="absolute inset-0 w-full h-full group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {basePath === "training" && (
          <div className="absolute top-0 left-0 bg-primary px-4 py-1 text-[10px] font-black tracking-widest text-primary-foreground uppercase rounded-br-xl shadow-lg z-10">
            Special Offer
          </div>
        )}
      </div>

      <CardContent className="p-0 flex-1 flex flex-col">
        {/* Content Area */}
        <div className="p-6 pb-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-1 bg-primary/10 px-2 py-0.5 rounded text-[10px] font-bold text-primary">
              <Star className="w-3 h-3 fill-primary" /> {rating}
            </div>
            <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-tighter">
              {students.toLocaleString()} Students Enrolled
            </span>
          </div>

          <h3 className="text-xl font-bold line-clamp-2 leading-tight mb-2 group-hover:text-primary transition-colors duration-300">
            {title}
          </h3>
          <p className="text-muted-foreground text-xs line-clamp-2 leading-relaxed mb-4">
            {description}
          </p>

          <div className="flex items-center gap-4 text-[10px] font-bold text-muted-foreground/70 uppercase tracking-widest">
            <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> {duration}</span>
            <span className="flex items-center gap-1.5"><BookOpen className="w-3 h-3" /> {lessons} Lessons</span>
          </div>
        </div>

        {/* Structured Bottom Section */}
        <div className="mt-auto bg-muted/30 border-t border-border/40 p-5 pt-4">
          <div className="flex items-end justify-between gap-4">
            <div className="flex flex-col">
              {basePath === "training" ? (
                <>
                  <span className="text-[10px] font-bold text-muted-foreground/50 line-through mb-0.5">
                    Original AED {price}
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-base font-black text-foreground">
                      AED {Math.round(price * 0.75).toLocaleString()}
                    </span>
                    <span className="text-[9px] font-bold text-green-600 bg-green-500/10 px-1.5 rounded border border-green-500/20">
                      -25%
                    </span>
                  </div>
                </>
              ) : (
                <span className="text-base font-black text-foreground">
                  {basePath === "engineering-consultancy" ? "Showcase Project" : `AED ${price.toLocaleString()}`}
                </span>
              )}
            </div>

            <Link to={`/${basePath}/${id}`}>
              <Button variant="gradient" size="sm" className="h-9 px-6 font-bold text-[11px] uppercase tracking-wider rounded-lg shadow-md hover:shadow-primary/20 transition-all duration-300">
                View Program
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
});

CourseCard.displayName = "CourseCard";

export default CourseCard;
