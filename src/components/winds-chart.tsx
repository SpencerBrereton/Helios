import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Wind } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { FlightPlan } from '../db/database';

interface WindsChartProps {
  flightPlan: FlightPlan;
  theme: 'light' | 'dark';
}

export function WindsChart({ flightPlan, theme }: WindsChartProps) {
  // Mock winds aloft data
  const windsData = [
    { altitude: 'FL100', speed: 25, direction: 240, temp: 5 },
    { altitude: 'FL150', speed: 35, direction: 250, temp: -2 },
    { altitude: 'FL200', speed: 48, direction: 260, temp: -15 },
    { altitude: 'FL250', speed: 62, direction: 265, temp: -28 },
    { altitude: 'FL300', speed: 78, direction: 270, temp: -40 },
    { altitude: 'FL350', speed: 95, direction: 275, temp: -52 },
    { altitude: 'FL380', speed: 105, direction: 280, temp: -58 },
    { altitude: 'FL400', speed: 98, direction: 285, temp: -60 },
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border/50 p-3 rounded-lg shadow-lg">
          <p className="text-accent mb-2">{payload[0].payload.altitude}</p>
          <p className="text-xs text-muted-foreground">
            Wind: {payload[0].payload.direction}° at {payload[0].value} kt
          </p>
          <p className="text-xs text-muted-foreground">
            Temp: {payload[0].payload.temp}°C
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
          <Wind className="w-5 h-5" />
          Winds Aloft Forecast
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={windsData}>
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
                label={{ 
                  value: 'Wind Speed (kt)', 
                  angle: -90, 
                  position: 'insideLeft',
                  style: { fontSize: '12px', fill: theme === 'dark' ? '#64748b' : '#94a3b8' }
                }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="speed" 
                stroke="#00d9ff" 
                strokeWidth={2}
                dot={{ fill: '#00d9ff', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="p-3 rounded-lg bg-background/50 border border-border/50">
            <div className="text-xs text-muted-foreground mb-1">Max Wind Speed</div>
            <div className="text-accent">105 kt @ FL380</div>
          </div>
          <div className="p-3 rounded-lg bg-background/50 border border-border/50">
            <div className="text-xs text-muted-foreground mb-1">Avg Direction</div>
            <div className="text-accent">270° (W)</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
