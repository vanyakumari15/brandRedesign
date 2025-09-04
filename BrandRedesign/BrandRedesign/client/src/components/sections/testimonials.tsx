import TestimonialCard from "@/components/ui/testimonial-card";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const testimonials = [
  {
    id: "1",
    content: "The Stellar Dark is absolutely incredible. Best coffee I've ever had, and the atmosphere in their stores is unmatched.",
    author: "Sarah Chen",
    role: "Design Director",
    avatarUrl: "https://pixabay.com/get/gfafc49f1eb8f0eee72a7c11c90cfaa5a9e84f187a24f8d70ace994cae72e764e626b4a47a348482a8e47b486d9dcfdfbdcb875283ef39934efb066f8b5856d46_1280.jpg",
    rating: 5,
  },
  {
    id: "2", 
    content: "Stellar Coffee has revolutionized my morning routine. The Golden Pour is my daily essential now.",
    author: "Marcus Rodriguez",
    role: "Tech Entrepreneur",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=80&h=80",
    rating: 5,
  },
  {
    id: "3",
    content: "The sustainability practices and incredible taste make Stellar my only choice. Truly exceptional quality.",
    author: "Emma Thompson", 
    role: "Environmental Scientist",
    avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=80&h=80",
    rating: 5,
  },
];

export default function Testimonials() {
  const scrollRef1 = useScrollAnimation();
  const scrollRef2 = useScrollAnimation();

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={scrollRef1} className="text-center mb-16 scroll-fade">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What Our <span className="gradient-text">Community</span> Says
          </h2>
        </div>

        <div ref={scrollRef2} className="grid grid-cols-1 md:grid-cols-3 gap-8 scroll-fade">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}
