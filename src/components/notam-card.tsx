import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { AlertTriangle, Info, Construction, X } from 'lucide-react';
import { Badge } from './ui/badge';
import type { FlightPlan } from '../db/database';

interface NotamCardProps {
  flightPlan: FlightPlan;
  theme: 'light' | 'dark';
}

export function NotamCard({ flightPlan, theme }: NotamCardProps) {
  // Mock NOTAM data
  const notams = [
    {
      id: '11/234',
      station: flightPlan.origin,
      type: 'runway',
      severity: 'warning',
      title: 'RWY 04R/22L CLSD',
      description: 'Runway 04R/22L closed for maintenance. Use alternate runway 04L/22R.',
      effective: 'Nov 12 14:00 - Nov 13 06:00 UTC',
      source: 'NOTAM',
    },
    {
      id: '11/235',
      station: flightPlan.origin,
      type: 'navaid',
      severity: 'info',
      title: 'ILS RWY 31L U/S',
      description: 'ILS approach for Runway 31L out of service. RNAV approaches available.',
      effective: 'Nov 12 12:00 - Nov 12 20:00 UTC',
      source: 'NOTAM',
    },
    {
      id: '11/187',
      station: flightPlan.destination,
      type: 'airspace',
      severity: 'caution',
      title: 'TFR ACTIVE',
      description: 'Temporary Flight Restriction in effect 10NM radius of KLAX due to special event.',
      effective: 'Nov 12 18:00 - Nov 13 02:00 UTC',
      source: 'TFR',
    },
    {
      id: '11/198',
      station: 'ENROUTE',
      type: 'weather',
      severity: 'info',
      title: 'SIGMET ACTIVE',
      description: 'Moderate turbulence reported FL280-FL340 along route. Consider altitude change.',
      effective: 'Nov 12 13:00 - Nov 12 19:00 UTC',
      source: 'SIGMET',
    },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'warning':
        return 'text-red-500 border-red-500/30 bg-red-500/10';
      case 'caution':
        return 'text-yellow-500 border-yellow-500/30 bg-yellow-500/10';
      default:
        return 'text-blue-500 border-blue-500/30 bg-blue-500/10';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'caution':
        return <Construction className="w-5 h-5 text-yellow-500" />;
      default:
        return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  return (
    <Card className="bg-card border-border/50">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-accent flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            NOTAMs & Restrictions
          </CardTitle>
          <Badge variant="outline" className="text-xs border-accent/30 text-accent">
            {notams.length} ACTIVE
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {notams.map((notam) => (
          <div
            key={notam.id}
            className={`p-4 rounded-lg border ${getSeverityColor(notam.severity)}`}
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5">
                {getSeverityIcon(notam.severity)}
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="tracking-wider text-accent">
                        {notam.station}
                      </span>
                      <Badge variant="outline" className="text-xs border-current">
                        {notam.source}
                      </Badge>
                    </div>
                    <div className={notam.severity === 'warning' ? 'text-red-400' : notam.severity === 'caution' ? 'text-yellow-400' : 'text-blue-400'}>
                      {notam.title}
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {notam.id}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {notam.description}
                </p>
                <div className="text-xs text-muted-foreground">
                  Effective: {notam.effective}
                </div>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
