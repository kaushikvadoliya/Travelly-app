import { Event, FlightTicket, HotelType, TravelCardItem } from '../types/data';

export type BookinStackParams = {
  BookingScreen: undefined;
  CulturalParis: {
    item: TravelCardItem;
  };
  TripsBooking: {
    item: TravelCardItem;
  };
  Filters: {
    isTrip: boolean;
  };
  TripBooking: undefined;
  AllTrips: undefined;
  ApartmentBooking: undefined;
  Hotels: undefined;
  ParticularHotel: {
    item: HotelType;
  };
  BookingRoom: {
    item: HotelType;
  };
  HotelBooking: {
    item: HotelType;
  };
  TransportBooking: undefined;
  Flights: undefined;
  TransportFilters: undefined;
  SelectedSeats: {
    item: FlightTicket;
  };
  BoardingPass: {
    item: FlightTicket;
  };
  EventBooking: undefined;
  Events: undefined;
  EventsFilters: undefined;
  ParticularEvents: {
    item: Event;
  };
  EventTicket: {
    item: Event;
  };
  Payment: {
    item: Event;
  };
  Confirmation: undefined;
};
