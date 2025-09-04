import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import LocationCard from "@/components/ui/location-card";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import type { Location } from "@shared/schema";

export default function LocationsSection() {
  const scrollRef1 = useScrollAnimation();
  const scrollRef2 = useScrollAnimation();

  const { data: locations, isLoading } = useQuery<Location[]>({
    queryKey: ["/api/locations"],
  });

  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={scrollRef1} className="text-center mb-16 scroll-fade">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Find Your <span className="gradient-text">Stellar</span> Experience
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Visit our thoughtfully designed spaces where coffee culture meets modern comfort
          </p>
        </div>

        <div ref={scrollRef2} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 scroll-fade">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="space-y-4">
                <Skeleton className="h-32 w-full rounded-2xl" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))
          ) : locations && locations.length > 0 ? (
            locations.map((location) => (
              <LocationCard key={location.id} location={location} />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground text-lg">No locations available at the moment.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
