import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Flame, Award, Users, Globe, Heart } from "lucide-react";

export default function About() {
  return (
    <div className="pt-16 min-h-screen bg-background">
      <title>About Us - Stellar Coffee Co.</title>
      <meta name="description" content="Learn about Stellar Coffee Co.'s mission to create extraordinary coffee experiences through sustainable practices and innovative brewing methods." />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Our <span className="gradient-text">Story</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From humble beginnings to becoming a beloved coffee destination, discover the passion and dedication behind Stellar Coffee Co.
          </p>
        </div>

        {/* Main Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=800" 
              alt="Coffee roastery with modern equipment" 
              className="rounded-2xl shadow-2xl w-full"
            />
          </div>
          <div>
            <h2 className="text-4xl font-bold mb-6">
              Crafting <span className="gradient-text">Excellence</span> Since Day One
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Our journey began with a simple mission: to bring the world's finest coffee experiences to every cup. Founded by coffee enthusiasts who believed that great coffee could change the world, we've built our reputation on quality, sustainability, and community.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              Today, we continue to source directly from farmers, ensuring fair trade and sustainable practices while innovating new ways to perfect the art of coffee brewing.
            </p>
            <Button 
              size="lg" 
              className="bg-secondary text-secondary-foreground px-8 py-4 text-lg font-semibold hover:bg-secondary/90"
              data-testid="button-join-mission"
            >
              Join Our Mission
            </Button>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-center mb-12">
            Our <span className="gradient-text">Values</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="glass-effect rounded-2xl p-8 text-center hover-lift">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Leaf className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Sustainability</h3>
                <p className="text-muted-foreground">
                  100% ethically sourced beans with direct trade relationships that support farming communities worldwide.
                </p>
              </CardContent>
            </Card>

            <Card className="glass-effect rounded-2xl p-8 text-center hover-lift">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Flame className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Craftsmanship</h3>
                <p className="text-muted-foreground">
                  Artisan roasting techniques perfected over years, ensuring each batch delivers exceptional flavor and aroma.
                </p>
              </CardContent>
            </Card>

            <Card className="glass-effect rounded-2xl p-8 text-center hover-lift">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Community</h3>
                <p className="text-muted-foreground">
                  Creating spaces where people connect, collaborate, and find inspiration over exceptional coffee.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-card rounded-2xl p-12 mb-20">
          <h2 className="text-4xl font-bold text-center mb-12">
            Our <span className="gradient-text">Impact</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2" data-testid="text-stat-locations">25+</div>
              <p className="text-muted-foreground">Locations Worldwide</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-secondary mb-2" data-testid="text-stat-farmers">150+</div>
              <p className="text-muted-foreground">Partner Farmers</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2" data-testid="text-stat-cups">1M+</div>
              <p className="text-muted-foreground">Cups Served Daily</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2" data-testid="text-stat-countries">12</div>
              <p className="text-muted-foreground">Countries Sourced</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
