import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Plane, ArrowRight, Calendar, Clock } from 'lucide-react';
import type { FlightPlan } from '../App';

interface FlightInputSidebarProps {
  onSubmit: (plan: FlightPlan) => void;
  theme: 'light' | 'dark';
}

export function FlightInputSidebar({ onSubmit, theme }: FlightInputSidebarProps) {
  const [origin, setOrigin] = useState('KJFK');
  const [destination, setDestination] = useState('KLAX');
  const [route, setRoute] = useState('DCT');
  const [aircraft, setAircraft] = useState('B737');
  const [departureTime, setDepartureTime] = useState('14:00');
  const [arrivalTime, setArrivalTime] = useState('18:30');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      origin,
      destination,
      route,
      aircraft,
      departureTime,
      arrivalTime,
    });
  };

  return (
    <aside className="w-80 border-r border-border bg-card/30 overflow-y-auto">
      <div className="p-6">
        <div className="mb-6">
          <h2 className="text-accent mb-1">Flight Planning</h2>
          <p className="text-xs text-muted-foreground">Configure mission parameters</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Origin */}
          <div className="space-y-2">
            <Label htmlFor="origin" className="text-xs tracking-wider text-muted-foreground">
              ORIGIN ICAO
            </Label>
            <div className="relative">
              <Input
                id="origin"
                value={origin}
                onChange={(e) => setOrigin(e.target.value.toUpperCase())}
                placeholder="KJFK"
                className="bg-background/50 border-border/50 pl-3"
                maxLength={4}
              />
            </div>
          </div>

          {/* Destination */}
          <div className="space-y-2">
            <Label htmlFor="destination" className="text-xs tracking-wider text-muted-foreground">
              DESTINATION ICAO
            </Label>
            <div className="relative">
              <Input
                id="destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value.toUpperCase())}
                placeholder="KLAX"
                className="bg-background/50 border-border/50 pl-3"
                maxLength={4}
              />
            </div>
          </div>

          {/* Route */}
          <div className="space-y-2">
            <Label htmlFor="route" className="text-xs tracking-wider text-muted-foreground">
              ROUTE
            </Label>
            <Input
              id="route"
              value={route}
              onChange={(e) => setRoute(e.target.value.toUpperCase())}
              placeholder="DCT or J60 KBOS"
              className="bg-background/50 border-border/50"
            />
          </div>

          {/* Aircraft */}
          <div className="space-y-2">
            <Label htmlFor="aircraft" className="text-xs tracking-wider text-muted-foreground">
              AIRCRAFT TYPE
            </Label>
            <Select value={aircraft} onValueChange={setAircraft}>
              <SelectTrigger className="bg-background/50 border-border/50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="B737">Boeing 737</SelectItem>
                <SelectItem value="B747">Boeing 747</SelectItem>
                <SelectItem value="B777">Boeing 777</SelectItem>
                <SelectItem value="B787">Boeing 787</SelectItem>
                <SelectItem value="A320">Airbus A320</SelectItem>
                <SelectItem value="A350">Airbus A350</SelectItem>
                <SelectItem value="A380">Airbus A380</SelectItem>
                <SelectItem value="CRJ">Bombardier CRJ</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Departure Time */}
          <div className="space-y-2">
            <Label htmlFor="departure" className="text-xs tracking-wider text-muted-foreground">
              DEPARTURE TIME (UTC)
            </Label>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="departure"
                type="time"
                value={departureTime}
                onChange={(e) => setDepartureTime(e.target.value)}
                className="bg-background/50 border-border/50 pl-10"
              />
            </div>
          </div>

          {/* Arrival Time */}
          <div className="space-y-2">
            <Label htmlFor="arrival" className="text-xs tracking-wider text-muted-foreground">
              ARRIVAL TIME (UTC)
            </Label>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="arrival"
                type="time"
                value={arrivalTime}
                onChange={(e) => setArrivalTime(e.target.value)}
                className="bg-background/50 border-border/50 pl-10"
              />
            </div>
          </div>

          <Button 
            type="submit" 
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            <Plane className="w-4 h-4 mr-2" />
            Generate Flight Plan
          </Button>
        </form>

        {/* Quick Stats */}
        <div className="mt-8 pt-6 border-t border-border/50 space-y-3">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Flight Time</span>
            <span className="text-accent">4h 30m</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Distance</span>
            <span className="text-accent">2,475 NM</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Cruise Alt</span>
            <span className="text-accent">FL380</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
