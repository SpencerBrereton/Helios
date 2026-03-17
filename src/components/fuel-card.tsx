import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Fuel, TrendingUp, AlertCircle } from 'lucide-react';
import { Badge } from './ui/badge';
import type { FlightPlan } from '../db/database';

interface FuelCardProps {
  flightPlan: FlightPlan;
  theme: 'light' | 'dark';
}

export function FuelCard({ flightPlan, theme }: FuelCardProps) {
  // Mock fuel calculations
  const fuelData = {
    trip: 18500,
    reserve: 4200,
    alternate: 2100,
    taxi: 800,
    total: 25600,
    contingency: 1850,
  };

  return (
    <Card className="bg-card border-border/50">
      <CardHeader className="pb-3">
        <CardTitle className="text-accent flex items-center gap-2">
          <Fuel className="w-5 h-5" />
          Fuel Planning
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          {/* Trip Fuel */}
          <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 border border-border/50">
            <div>
              <div className="text-xs text-muted-foreground">Trip Fuel</div>
              <div className="text-accent mt-1">{fuelData.trip.toLocaleString()} lbs</div>
            </div>
            <TrendingUp className="w-5 h-5 text-muted-foreground" />
          </div>

          {/* Reserve */}
          <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 border border-border/50">
            <div>
              <div className="text-xs text-muted-foreground">Reserve (45min)</div>
              <div className="text-accent mt-1">{fuelData.reserve.toLocaleString()} lbs</div>
            </div>
          </div>

          {/* Alternate */}
          <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 border border-border/50">
            <div>
              <div className="text-xs text-muted-foreground">Alternate</div>
              <div className="text-accent mt-1">{fuelData.alternate.toLocaleString()} lbs</div>
            </div>
          </div>

          {/* Contingency */}
          <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 border border-border/50">
            <div>
              <div className="text-xs text-muted-foreground">Contingency (10%)</div>
              <div className="text-accent mt-1">{fuelData.contingency.toLocaleString()} lbs</div>
            </div>
          </div>

          {/* Taxi */}
          <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 border border-border/50">
            <div>
              <div className="text-xs text-muted-foreground">Taxi</div>
              <div className="text-accent mt-1">{fuelData.taxi.toLocaleString()} lbs</div>
            </div>
          </div>
        </div>

        {/* Total */}
        <div className="p-4 rounded-lg bg-accent/10 border border-accent/30">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground mb-1">Total Required</div>
              <div className="text-accent">{fuelData.total.toLocaleString()} lbs</div>
            </div>
            <Badge variant="outline" className="border-accent/30 text-accent">
              COMPUTED
            </Badge>
          </div>
        </div>

        {/* Additional Info */}
        <div className="space-y-2 text-xs">
          <div className="flex justify-between text-muted-foreground">
            <span>Fuel Flow</span>
            <span className="text-accent">4,100 lbs/hr</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>Endurance</span>
            <span className="text-accent">6h 14m</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>Alternate Airport</span>
            <span className="text-accent">KBOS</span>
          </div>
        </div>

        <div className="flex items-start gap-2 p-3 rounded-lg bg-blue-500/10 border border-blue-500/30 text-xs">
          <AlertCircle className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
          <span className="text-blue-400">
            Calculated per {flightPlan.aircraft} performance profile at FL380
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
