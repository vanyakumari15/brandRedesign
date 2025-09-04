import Hero from "@/components/sections/hero";
import FeaturedProducts from "@/components/sections/featured-products";
import AboutSection from "@/components/sections/about-section";
import LocationsSection from "@/components/sections/locations-section";
import Testimonials from "@/components/sections/testimonials";
import Newsletter from "@/components/sections/newsletter";

export default function Home() {
  return (
    <div>
      <title>Stellar Coffee Co. - Premium Coffee Experience Reimagined</title>
      <meta name="description" content="Discover extraordinary coffee experiences with Stellar Coffee Co. Premium blends, sustainable sourcing, and innovative brewing methods." />
      
      <Hero />
      <FeaturedProducts />
      <AboutSection />
      <LocationsSection />
      <Testimonials />
      <Newsletter />
    </div>
  );
}
