import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

interface TestimonialCardProps {
  testimonial: {
    id: string;
    content: string;
    author: string;
    role: string;
    avatarUrl: string;
    rating: number;
  };
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <Card className="glass-effect rounded-2xl p-8 hover-lift h-full">
      <CardContent className="p-0 flex flex-col h-full">
        <div className="flex mb-4">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star 
              key={index}
              className={`w-5 h-5 ${index < testimonial.rating ? 'text-primary fill-current' : 'text-muted-foreground'}`}
            />
          ))}
        </div>
        <p className="text-muted-foreground mb-6 italic flex-grow" data-testid={`text-testimonial-content-${testimonial.id}`}>
          "{testimonial.content}"
        </p>
        <div className="flex items-center space-x-4">
          <img 
            src={testimonial.avatarUrl} 
            alt={testimonial.author} 
            className="w-12 h-12 rounded-full object-cover"
            data-testid={`img-testimonial-avatar-${testimonial.id}`}
          />
          <div>
            <h4 className="font-semibold" data-testid={`text-testimonial-author-${testimonial.id}`}>
              {testimonial.author}
            </h4>
            <p className="text-sm text-muted-foreground" data-testid={`text-testimonial-role-${testimonial.id}`}>
              {testimonial.role}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
