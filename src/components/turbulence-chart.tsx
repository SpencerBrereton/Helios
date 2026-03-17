import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Waves } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { FlightPlan } from '../db/database';

interface TurbulenceChartProps {
  flightPlan: FlightPlan;
  theme: 'light' | 'dark';
}

export function TurbulenceChart({ flightPlan, theme }: TurbulenceChartProps) {
  // Mock turbulence forecast data
  const turbulenceData = [
    { altitude: 'FL100', intensity: 1, label: 'Light' },
    { altitude: 'FL150', intensity: 1, label: 'Light' },
    { altitude: 'FL200', intensity: 2, label: 'Light-Mod' },
    { altitude: 'FL250', intensity: 3, label: 'Moderate' },
    { altitude: 'FL300', intensity: 3, label: 'Moderate' },
    { altitude: 'FL350', intensity: 2, label: 'Light-Mod' },
    { altitude: 'FL380', intensity: 2, label: 'Light-Mod' },
    { altitude: 'FL400', intensity: 1, label: 'Light' },
  ];

  const getColorByIntensity = (intensity: number) => {
    switch (intensity) {
      case 1:
        return '#22c55e'; // green
      case 2:
        return '#eab308'; // yellow
      case 3:
        return '#f97316'; // orange
      case 4:
        return '#ef4444'; // red
      default:
        return '#64748b'; // gray
    }
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border/50 p-3 rounded-lg shadow-lg">
          <p className="text-accent mb-1">{payload[0].payload.altitude}</p>
          <p className="text-xs text-muted-foreground">
            Turbulence: {payload[0].payload.label}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="bg-card border-border/50">
      <CardHeader className="pb-3">
        <CardTitle className="text-accent flex items-center gap-2">
          <Waves className="w-5 h-5" />
          Turbulence Forecast
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={turbulenceData}>
              <CartesianGrid 
                strokeDasharray="3 3" 
                stroke={theme === 'dark' ? '#1e293b' : '#e2e8f0'}
              />
              <XAxis 
                dataKey="altitude" 
                stroke={theme === 'dark' ? '#64748b' : '#94a3b8'}
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke={theme === 'dark' ? '#64748b' : '#94a3b8'}
                style={{ fontSize: '12px' }}
                domain={[0, 4]}
                ticks={[0, 1, 2, 3, 4]}
                label={{ 
                  value: 'Intensity', 
                  angle: -90, 
                  position: 'insideLeft',
                  style: { fontSize: '12px', fill: theme === 'dark' ? '#64748b' : '#94a3b8' }
                }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="intensity" radius={[4, 4, 0, 0]}>
                {turbulenceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getColorByIntensity(entry.intensity)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-green-500"></div>
              <span className="text-muted-foreground">Light (1)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-yellow-500"></div>
              <span className="text-muted-foreground">Light-Moderate (2)</span>
            </div>
          </div>
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-orange-500"></div>
              <span className="text-muted-foreground">Moderate (3)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-red-500"></div>
              <span className="text-muted-foreground">Severe (4)</span>
            </div>
          </div>
        </div>

        <div className="mt-4 p-3 rounded-lg bg-orange-500/10 border border-orange-500/30 text-xs text-orange-400">
          Moderate turbulence expected FL250-FL300. Consider FL350+ for smoother ride.
        </div>
      </CardContent>
    </Card>
  );
}
