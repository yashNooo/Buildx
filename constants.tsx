
import { TripData, TripPhase } from './types';

export const INITIAL_TRIP: TripData = {
  destination: 'Tokyo',
  startDate: '2024-10-15',
  endDate: '2024-10-25',
  origin: 'JFK',
  budget: 2000,
  spent: 1240,
  tasks: [
    { id: '1', title: 'Packing List', subtitle: '60% Complete', completed: false, icon: 'luggage', color: 'bg-orange-100 text-orange-600' },
    { id: '2', title: 'Visa Status', subtitle: 'Approved', completed: true, icon: 'description', color: 'bg-blue-100 text-blue-600' },
    { id: '3', title: 'Currency Exchange', subtitle: 'Pick up JPY 50,000', completed: false, icon: 'currency_exchange', color: 'bg-green-100 text-green-600' }
  ],
  itinerary: [
    { id: '101', time: '09:30 AM', title: 'Arrive at NRT', description: 'Flight JL001 from SFO', location: 'Terminal 2', icon: 'flight_land', status: 'completed' },
    { id: '102', time: '10:00 AM', title: 'Meiji Jingu Forest Walk', description: 'Serene park visit', location: 'Shibuya', icon: 'nature', status: 'current', image: 'https://picsum.photos/seed/tokyo1/400/200' },
    { id: '103', time: '07:30 PM', title: 'Omakase Dinner', description: 'Reservation at Jiro', location: 'Ginza', icon: 'restaurant', status: 'upcoming' }
  ]
};
