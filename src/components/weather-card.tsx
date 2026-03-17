import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Cloud, CloudRain, AlertTriangle } from 'lucide-react';
import { Badge } from './ui/badge';
import type { FlightPlan } from '../db/database';

interface WeatherCardProps {
  title: string;
  type: 'metar' | 'taf';
  flightPlan: FlightPlan;
  theme: 'light' | 'dark';
}

export function WeatherCard({ title, type, flightPlan, theme }: WeatherCardProps) {
  // Mock data
  const metarData = [
    {
      station: flightPlan.origin,
      report: `${flightPlan.origin} 121453Z 27015G25KT 10SM FEW050 SCT100 23/14 A2990 RMK AO2`,
      conditions: 'VFR',
      temp: '23°C',
      wind: '270° 15kt G25',
    },
    {
      station: flightPlan.destination,
      report: `${flightPlan.destination} 121456Z 24012KT 10SM SCT040 BKN100 18/12 A3005 RMK AO2`,
      conditions: 'VFR',
      temp: '18°C',
      wind: '240° 12kt',
    },
  ];

  const tafData = [
    {
      station: flightPlan.origin,
      report: `${flightPlan.origin} 121720Z 1218/1324 27015G25KT P6SM FEW050 SCT100\nFM122000 28012KT P6SM SCT050 BKN100\nFM130200 29008KT P6SM BKN050`,
      validity: '12/18:00 - 13/24:00 UTC',
    },
    {
      station: flightPlan.destination,
      report: `${flightPlan.destination} 121735Z 1218/1324 24012KT P6SM SCT040 BKN100\nFM122100 26010KT P6SM BKN050\nFM130300 27008KT P6SM OVC040`,
      validity: '12/18:00 - 13/24:00 UTC',
    },
  ];

  const data = type === 'metar' ? metarData : tafData;

  return (
    <Card className="bg-card border-border/50">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-accent flex items-center gap-2">
            <Cloud className="w-5 h-5" />
            {title}
          </CardTitle>
          <Badge variant="outline" className="text-xs border-accent/30 text-accent">
            LIVE
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {data.map((item, index) => (
          <div 
            key={index}
            className="p-4 rounded-lg bg-background/50 border border-border/50 space-y-2"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <span className="tracking-wider text-accent">{item.station}</span>
                {type === 'metar' && 'conditions' in item && (
                  <Badge 
                    variant="outline" 
                    className={`text-xs ${
                      item.conditions === 'VFR' 
                        ? 'border-green-500/30 text-green-500' 
                        : 'border-yellow-500/30 text-yellow-500'
                    }`}
                  >
                    {item.conditions}
                  </Badge>
                )}
              </div>
              {type === 'metar' && 'temp' in item && (
                <div className="text-xs text-muted-foreground">
                  {item.temp} | {item.wind}
                </div>
              )}
            </div>
            <pre className="text-xs text-muted-foreground font-mono overflow-x-auto whitespace-pre-wrap">
              {item.report}
            </pre>
            {type === 'taf' && 'validity' in item && (
              <div className="text-xs text-muted-foreground pt-1">
                Valid: {item.validity}
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
