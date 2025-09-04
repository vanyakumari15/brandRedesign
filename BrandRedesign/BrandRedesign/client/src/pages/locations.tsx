import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import LocationCard from "@/components/ui/location-card";
import type { Location } from "@shared/schema";

export default function Locations() {
  const { data: locations, isLoading } = useQuery<Location[]>({
    queryKey: ["/api/locations"],
  });

  return (
    <div className="pt-16 min-h-screen bg-background">
      <title>Locations - Stellar Coffee Co.</title>
      <meta name="description" content="Find Stellar Coffee Co. locations near you. Visit our thoughtfully designed spaces where coffee culture meets modern comfort." />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Our <span className="gradient-text">Locations</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Visit our thoughtfully designed spaces where coffee culture meets modern comfort
          </p>
        </div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="space-y-4">
                <Skeleton className="h-40 w-full rounded-2xl" />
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
    </div>
  );
}
