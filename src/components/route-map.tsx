import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Map, Navigation } from 'lucide-react';
import { Badge } from './ui/badge';
import type { FlightPlan } from '../db/database';

interface RouteMapProps {
  flightPlan: FlightPlan;
  theme: 'light' | 'dark';
}

export function RouteMap({ flightPlan, theme }: RouteMapProps) {
  return (
    <Card className="bg-card border-border/50">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-accent flex items-center gap-2">
            <Map className="w-5 h-5" />
            Route Overview
          </CardTitle>
          <Badge variant="outline" className="text-xs border-accent/30 text-accent">
            {flightPlan.route}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        {/* Simulated route map */}
        <div className="relative h-64 rounded-lg bg-gradient-to-br from-blue-950/50 to-slate-900/50 border border-border/50 overflow-hidden">
          {/* Grid overlay */}
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `
              linear-gradient(${theme === 'dark' ? '#00d9ff' : '#0066cc'} 1px, transparent 1px),
              linear-gradient(90deg, ${theme === 'dark' ? '#00d9ff' : '#0066cc'} 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}></div>
          
          {/* Route line */}
          <svg className="absolute inset-0 w-full h-full">
            <defs>
              <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{ stopColor: '#00d9ff', stopOpacity: 0.8 }} />
                <stop offset="100%" style={{ stopColor: '#0099ff', stopOpacity: 0.8 }} />
              </linearGradient>
            </defs>
            <path
              d="M 50 180 Q 200 100, 550 120"
              stroke="url(#routeGradient)"
              strokeWidth="3"
              fill="none"
              strokeDasharray="8 4"
            />
          </svg>

          {/* Origin marker */}
          <div className="absolute left-12 bottom-12 flex flex-col items-center">
            <div className="w-3 h-3 rounded-full bg-accent animate-pulse shadow-lg shadow-accent/50"></div>
            <div className="mt-2 px-2 py-1 rounded bg-card/90 border border-accent/30">
              <span className="text-xs tracking-wider text-accent">{flightPlan.origin}</span>
            </div>
          </div>

          {/* Destination marker */}
          <div className="absolute right-12 top-28 flex flex-col items-center">
            <div className="w-3 h-3 rounded-full bg-accent animate-pulse shadow-lg shadow-accent/50"></div>
            <div className="mt-2 px-2 py-1 rounded bg-card/90 border border-accent/30">
              <span className="text-xs tracking-wider text-accent">{flightPlan.destination}</span>
            </div>
          </div>

          {/* Aircraft icon */}
          <div className="absolute left-1/3 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <Navigation className="w-6 h-6 text-accent rotate-45" />
          </div>
        </div>

        {/* Route details */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          <div className="p-3 rounded-lg bg-background/50 border border-border/50">
            <div className="text-xs text-muted-foreground mb-1">Distance</div>
            <div className="text-accent">2,475 NM</div>
          </div>
          <div className="p-3 rounded-lg bg-background/50 border border-border/50">
            <div className="text-xs text-muted-foreground mb-1">Flight Time</div>
            <div className="text-accent">4h 30m</div>
          </div>
          <div className="p-3 rounded-lg bg-background/50 border border-border/50">
            <div className="text-xs text-muted-foreground mb-1">Great Circle</div>
            <div className="text-accent">2,451 NM</div>
          </div>
        </div>

        {/* Waypoints */}
        <div className="mt-4 p-3 rounded-lg bg-background/50 border border-border/50">
          <div className="text-xs text-muted-foreground mb-2">Route Waypoints</div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="text-xs border-accent/30">
              {flightPlan.origin}
            </Badge>
            <span className="text-muted-foreground">→</span>
            <Badge variant="outline" className="text-xs border-border">
              BIGGY
            </Badge>
            <span className="text-muted-foreground">→</span>
            <Badge variant="outline" className="text-xs border-border">
              J60
            </Badge>
            <span className="text-muted-foreground">→</span>
            <Badge variant="outline" className="text-xs border-border">
              FRNCH
            </Badge>
            <span className="text-muted-foreground">→</span>
            <Badge variant="outline" className="text-xs border-border">
              SAYGE
            </Badge>
            <span className="text-muted-foreground">→</span>
            <Badge variant="outline" className="text-xs border-accent/30">
              {flightPlan.destination}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
