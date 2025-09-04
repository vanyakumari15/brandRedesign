import { Button } from "@/components/ui/button";
import { Leaf, Flame, Award } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export default function AboutSection() {
  const scrollRef1 = useScrollAnimation();
  const scrollRef2 = useScrollAnimation();

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div ref={scrollRef1} className="scroll-fade">
            <img 
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=800" 
              alt="Coffee roastery with modern equipment" 
              className="rounded-2xl shadow-2xl w-full"
            />
          </div>
          <div ref={scrollRef2} className="scroll-fade">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Crafting <span className="gradient-text">Excellence</span><br />
              Since Day One
            </h2>
            <p className="text-xl text-muted-foreground mb-6">
              Our journey began with a simple mission: to bring the world's finest coffee experiences to every cup. We source directly from farmers, ensuring fair trade and sustainable practices.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">100% Sustainable</h3>
                  <p className="text-muted-foreground">Ethically sourced from certified farms</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center">
                  <Flame className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h3 className="font-semibold">Artisan Roasted</h3>
                  <p className="text-muted-foreground">Small batch roasting for optimal flavor</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center">
                  <Award className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold">Award Winning</h3>
                  <p className="text-muted-foreground">Recognized by coffee connoisseurs worldwide</p>
                </div>
              </div>
            </div>
            <Button 
              size="lg" 
              className="bg-secondary text-secondary-foreground px-8 py-4 text-lg font-semibold hover:bg-secondary/90 hover-lift"
              data-testid="button-learn-story"
            >
              Learn Our Story
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
