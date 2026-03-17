import Dexie, { type Table } from 'dexie';

export interface FlightPlan {
  id?: number;
  origin: string;
  destination: string;
  route: string;
  aircraft: string;
  departureTime: string;
  arrivalTime: string;
  createdAt: number;
}

export class HeliosDatabase extends Dexie {
  flightPlans!: Table<FlightPlan>;

  constructor() {
    super('HeliosDatabase');
    this.version(1).stores({
      flightPlans: '++id, origin, destination, aircraft, createdAt'
    });
  }
}

export const db = new HeliosDatabase();
