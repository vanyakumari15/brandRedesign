import { Button } from "@/components/ui/button";
import { ChevronDown, Rocket, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.7)), url('https://images.unsplash.com/photo-1447933601403-0c6688de566e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2061&h=1374')`
        }}
      ></div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full animate-float"></div>
      <div className="absolute top-40 right-20 w-12 h-12 bg-secondary/20 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-40 left-20 w-16 h-16 bg-accent/20 rounded-full animate-float" style={{ animationDelay: '4s' }}></div>

      <div className="relative z-10 text-center max-w-6xl mx-auto px-4 pt-16">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 animate-fade-in">
          <span className="gradient-text">Stellar</span><br />
          <span className="text-foreground">Coffee Experience</span>
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-slide-up">
          Discover extraordinary flavors crafted from sustainable beans, sourced from the world's finest coffee regions and roasted to perfection.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
          <Button 
            size="lg" 
            className="bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover:bg-primary/90 hover-lift"
            data-testid="button-explore-menu"
          >
            <Rocket className="w-5 h-5 mr-2" />
            Explore Menu
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="glass-effect text-foreground px-8 py-4 text-lg font-semibold hover:bg-white/20"
            data-testid="button-find-locations"
          >
            <MapPin className="w-5 h-5 mr-2" />
            Find Locations
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-muted-foreground" />
      </div>
    </section>
  );
}
