import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Plane, ArrowRight, Calendar, Clock, MapPin } from 'lucide-react';
import { db, type FlightPlan } from '../db/database';

interface FlightInputSidebarProps {
  onSubmit: (plan: Omit<FlightPlan, 'id' | 'createdAt'>) => void;
  theme: 'light' | 'dark';
}

// Placeholder list - will be updated with your codes list
const PRESET_AIRPORTS = [
  { code: 'KJFK', name: 'John F. Kennedy Intl' },
  { code: 'KLAX', name: 'Los Angeles Intl' },
  { code: 'KORD', name: 'Chicago O\'Hare Intl' },
  { code: 'KATL', name: 'Hartsfield-Jackson Atlanta Intl' },
  { code: 'KDFW', name: 'Dallas/Fort Worth Intl' },
  { code: 'KDEN', name: 'Denver Intl' },
  { code: 'KSEA', name: 'Seattle-Tacoma Intl' },
  { code: 'KMIA', name: 'Miami Intl' },
  { code: 'KBOS', name: 'Boston Logan Intl' },
  { code: 'KSFO', name: 'San Francisco Intl' },
  { code: 'KLAS', name: 'Harry Reid Intl' },
  { code: 'KPHX', name: 'Phoenix Sky Harbor Intl' },
  { code: 'KIAH', name: 'George Bush Intercontinental' },
  { code: 'KMSP', name: 'Minneapolis-Saint Paul Intl' },
  { code: 'KDTW', name: 'Detroit Metropolitan' },
  { code: 'KPHL', name: 'Philadelphia Intl' },
  { code: 'KBWI', name: 'Baltimore/Washington Intl' },
  { code: 'KSLC', name: 'Salt Lake City Intl' },
  { code: 'KPDX', name: 'Portland Intl' },
  { code: 'KSAN', name: 'San Diego Intl' },
  { code: 'CYYZ', name: 'Toronto Pearson Intl' },
  { code: 'CYVR', name: 'Vancouver Intl' },
  { code: 'CYUL', name: 'Montréal-Trudeau Intl' },
  { code: 'CYYC', name: 'Calgary Intl' },
  { code: 'CYEG', name: 'Edmonton Intl' },
  { code: 'CYOW', name: 'Ottawa Macdonald-Cartier Intl' },
  { code: 'CYHZ', name: 'Halifax Stanfield Intl' },
  { code: 'CYWG', name: 'Winnipeg James Armstrong Richardson Intl' },
  { code: 'CYQB', name: 'Québec City Jean Lesage Intl' },
  { code: 'CYYT', name: 'St. John\'s Intl' },
  { code: 'MMMX', name: 'Mexico City Intl' },
  { code: 'MMUN', name: 'Cancún Intl' },
  { code: 'MMGL', name: 'Guadalajara Intl' },
  { code: 'MMMD', name: 'Mérida Intl' },
  { code: 'MMPR', name: 'Licenciado Gustavo Díaz Ordaz Intl' },
  { code: 'MMTO', name: 'Toluca Intl' },
  { code: 'MMTJ', name: 'Tijuana Intl' },
  { code: 'MMCZ', name: 'Cozumel Intl' },
  { code: 'MMSD', name: 'Los Cabos Intl' },
  { code: 'MMHO', name: 'Hermosillo Intl' },
  { code: 'MUHA', name: 'José Martí Intl' },
  { code: 'MDSD', name: 'Las Américas Intl' },
  { code: 'MDPC', name: 'Punta Cana Intl' },
  { code: 'TJSJ', name: 'Luis Muñoz Marín Intl' },
  { code: 'TNCM', name: 'Princess Juliana Intl' },
  { code: 'TFFR', name: 'Pointe-à-Pitre Intl' },
  { code: 'MKJP', name: 'Norman Manley Intl' },
  { code: 'MTPP', name: 'Toussaint Louverture Intl' },
  { code: 'MROC', name: 'Juan Santamaría Intl' },
  { code: 'MPTO', name: 'Tocumen Intl' },
  { code: 'SBGR', name: 'São Paulo/Guarulhos Intl' },
  { code: 'SBGL', name: 'Rio de Janeiro/Galeão Intl' },
  { code: 'SBBR', name: 'Brasília Intl' },
  { code: 'SBSP', name: 'São Paulo/Congonhas' },
  { code: 'SBPA', name: 'Salgado Filho Intl' },
  { code: 'SBRJ', name: 'Santos Dumont' },
  { code: 'SBCF', name: 'Belo Horizonte Intl' },
  { code: 'SBRF', name: 'Recife/Guararapes Intl' },
  { code: 'SBFZ', name: 'Pinto Martins Intl' },
  { code: 'SBEG', name: 'Manaus Intl' },
  { code: 'SAEZ', "name": "Ministro Pistarini Intl" },
  { code: 'SABE', "name": "Aeroparque Jorge Newbery" },
  { code: 'SACO', "name": "Ingeniero Aeronáutico Ambrosio L.V. Taravella Intl" },
  { code: 'SCEL', "name": "Arturo Merino Benítez Intl" },
  { code: 'SCQP', "name": "La Araucanía" },
  { code: 'SPJC', "name": "Jorge Chávez Intl" },
  { code: 'SPQU', "name": "Rodríguez Ballón Intl" },
  { code: 'SEQM', "name": "Mariscal Sucre Intl" },
  { code: 'SEGU', "name": "José Joaquín de Olmedo Intl" },
  { code: 'SKBO', "name": "El Dorado Intl" },
  { code: 'SKCL', "name": "Alfonso Bonilla Aragón Intl" },
  { code: 'SKRG', "name": "José María Córdova Intl" },
  { code: 'SVMI', "name": "Simón Bolívar Intl" },
  { code: 'SVBC', "name": "General José Antonio Anzoátegui Intl" },
  { code: 'SUMU', "name": "Carrasco Intl" },
  { code: 'SULS', "name": "Capitán de Corbeta Carlos A. Curbelo Intl" },
  { code: 'SLVR', "name": "Viru Viru Intl" },
  { code: 'SLLP', "name": "El Alto Intl" },
  { code: 'SGAS', "name": "Silvio Pettirossi Intl" },
  { code: 'SGES', "name": "Guaraní Intl" },
  { code: 'SBSV', "name": "Salvador Intl" },
  { code: 'SBRP', "name": "Leite Lopes" },
  { code: 'SBCT', "name": "Afonso Pena Intl" },
  { code: 'SBFL', "name": "Hercílio Luz Intl" },
  { code: 'SBKP', "name": "Viracopos Intl" },
  { code: 'SBMO', "name": "Zumbi dos Palmares Intl" },
  { code: 'SBNF', "name": "Ministro Victor Konder Intl" },
  { code: 'SBVT', "name": "Eurico de Aguiar Salles" },
  { code: 'SBJU', "name": "Orlando Bezerra de Menezes" },
  { code: 'SBTB', "name": "Tabatinga Intl" },
  { code: 'KTPA', name: 'Tampa Intl' },
  { code: 'KCLT', name: 'Charlotte Douglas Intl' },
  { code: 'KAUS', name: 'Austin-Bergstrom Intl' },
  { code: 'KDAL', name: 'Dallas Love Field' },
  { code: 'KRSW', name: 'Southwest Florida Intl' },
  { code: 'KCVG', name: 'Cincinnati/Northern Kentucky Intl' },
  { code: 'KSTL', name: 'St. Louis Lambert Intl' },
  { code: 'KMKE', name: 'Milwaukee Mitchell Intl' },
  { code: 'KOKC', name: 'Will Rogers World' },
  { code: 'KABQ', name: 'Albuquerque Intl Sunport' }
];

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
            <Label htmlFor="origin" className="text-xs tracking-wider text-muted-foreground uppercase">
              Origin ICAO
            </Label>
            <Select value={origin} onValueChange={setOrigin}>
              <SelectTrigger id="origin" className="bg-background/50 border-border/50">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <SelectValue placeholder="Select Origin" />
                </div>
              </SelectTrigger>
              <SelectContent>
                {PRESET_AIRPORTS.filter(ap => ap.code !== destination).map(airport => (
                  <SelectItem key={airport.code} value={airport.code}>
                    <span className="font-mono text-accent mr-2">{airport.code}</span>
                    <span className="text-xs text-muted-foreground">{airport.name}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Destination */}
          <div className="space-y-2">
            <Label htmlFor="destination" className="text-xs tracking-wider text-muted-foreground uppercase">
              Destination ICAO
            </Label>
            <Select value={destination} onValueChange={setDestination}>
              <SelectTrigger id="destination" className="bg-background/50 border-border/50">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <SelectValue placeholder="Select Destination" />
                </div>
              </SelectTrigger>
              <SelectContent>
                {PRESET_AIRPORTS.filter(ap => ap.code !== origin).map(airport => (
                  <SelectItem key={airport.code} value={airport.code}>
                    <span className="font-mono text-accent mr-2">{airport.code}</span>
                    <span className="text-xs text-muted-foreground">{airport.name}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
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

