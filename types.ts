
export enum TripPhase {
  PRE_TRIP = 'PRE_TRIP',
  DURING_TRIP = 'DURING_TRIP',
  POST_TRIP = 'POST_TRIP',
  PLANNING = 'PLANNING'
}

export interface Task {
  id: string;
  title: string;
  subtitle: string;
  completed: boolean;
  icon: string;
  color: string;
}

export interface Activity {
  id: string;
  time: string;
  title: string;
  description: string;
  location: string;
  icon: string;
  status: 'completed' | 'current' | 'upcoming';
  image?: string;
}

export interface Expense {
  id: string;
  merchant: string;
  amount: number;
  category: string;
  time: string;
  payer: string;
}

export interface TripData {
  destination: string;
  startDate: string;
  endDate: string;
  origin: string;
  budget: number;
  spent: number;
  tasks: Task[];
  itinerary: Activity[];
}
