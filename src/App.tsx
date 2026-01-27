import { useState } from 'react';
import { Navigation } from './components/navigation';
import { FlightInputSidebar } from './components/flight-input-sidebar';
import { WeatherCard } from './components/weather-card';
import { FuelCard } from './components/fuel-card';
import { NotamCard } from './components/notam-card';
import { WindsChart } from './components/winds-chart';
import { TurbulenceChart } from './components/turbulence-chart';
import { RouteMap } from './components/route-map';

export interface FlightPlan {
  origin: string;
  destination: string;
  route: string;
  aircraft: string;
  departureTime: string;
  arrivalTime: string;
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [flightPlan, setFlightPlan] = useState<FlightPlan | null>(null);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <div className={`${theme} min-h-screen`}>
      <div className="min-h-screen bg-background text-foreground">
        <Navigation theme={theme} onToggleTheme={toggleTheme} />
        
        <div className="flex h-[calc(100vh-64px)]">
          <FlightInputSidebar onSubmit={setFlightPlan} theme={theme} />
          
          <main className="flex-1 overflow-y-auto p-6">
            {!flightPlan ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-accent/10 flex items-center justify-center">
                    <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h2 className="text-muted-foreground">
                    Enter flight parameters to begin mission planning
                  </h2>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Route Overview */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <RouteMap flightPlan={flightPlan} theme={theme} />
                  </div>
                  <FuelCard flightPlan={flightPlan} theme={theme} />
                </div>

                {/* Weather Data */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <WeatherCard 
                    title="METAR Reports" 
                    type="metar"
                    flightPlan={flightPlan}
                    theme={theme}
                  />
                  <WeatherCard 
                    title="TAF Forecasts" 
                    type="taf"
                    flightPlan={flightPlan}
                    theme={theme}
                  />
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <WindsChart flightPlan={flightPlan} theme={theme} />
                  <TurbulenceChart flightPlan={flightPlan} theme={theme} />
                </div>

                {/* NOTAMs */}
                <NotamCard flightPlan={flightPlan} theme={theme} />
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
