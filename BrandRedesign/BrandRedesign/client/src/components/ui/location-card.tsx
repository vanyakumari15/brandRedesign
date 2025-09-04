import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Clock, ArrowRight } from "lucide-react";
import type { Location } from "@shared/schema";

interface LocationCardProps {
  location: Location;
}

export default function LocationCard({ location }: LocationCardProps) {
  return (
    <Card className="glass-effect rounded-2xl p-6 hover-lift">
      <CardContent className="p-0">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
            <MapPin className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-xl font-bold" data-testid={`text-location-name-${location.id}`}>
              {location.name}
            </h3>
            <p className="text-muted-foreground" data-testid={`text-location-city-${location.id}`}>
              {location.city}, {location.state}
            </p>
          </div>
        </div>
        <p className="text-muted-foreground mb-4" data-testid={`text-location-description-${location.id}`}>
          {location.description}
        </p>
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground flex items-center" data-testid={`text-location-hours-${location.id}`}>
            <Clock className="w-4 h-4 mr-1" />
            {location.hours}
          </span>
          <button 
            className="text-primary hover:text-primary/80 transition-colors flex items-center"
            data-testid={`button-directions-${location.id}`}
          >
            Get Directions 
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
