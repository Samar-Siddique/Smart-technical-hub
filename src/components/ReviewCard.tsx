import { Star } from 'lucide-react';

interface ReviewCardProps {
  rating: number;
  text: string;
  name: string;
  title: string;
  avatar: string;
}

const ReviewCard = ({ rating, text, name, title, avatar }: ReviewCardProps) => {
  return (
    <div className="bg-card rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col h-full border border-border">
      <div className="flex gap-1 mb-4 md:mb-6">
        {[...Array(rating)].map((_, i) => (
          <Star
            key={i}
            className="w-4 h-4 md:w-5 md:h-5 fill-yellow-400 text-yellow-400"
          />
        ))}
      </div>

      <p className="text-foreground text-sm md:text-base leading-relaxed mb-6 md:mb-8 flex-grow">
        {text}
      </p>

      <div className="flex items-center justify-between mt-auto">
        <div>
          <h4 className="font-semibold text-foreground text-base md:text-lg mb-1">
            {name}
          </h4>
          <p className="text-muted-foreground text-xs md:text-sm">
            {title}
          </p>
        </div>
        {/* <img
          src={avatar}
          alt={name}
          className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover flex-shrink-0"
        /> */}
      </div>
    </div>
  );
};

export default ReviewCard;
