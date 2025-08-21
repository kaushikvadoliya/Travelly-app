import { NavigatorScreenParams } from '@react-navigation/native';
import { Event, FlightTicket, HotelType, TravelCardItem } from '../types/data';

export type BookingParams = {
  BookingStack: NavigatorScreenParams<BookingStackParams>;
};

export type BookingStackParams = {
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
  Events: {
    selectedEvent: Event[];
    length: number;
  };
  EventsFilters: undefined;
  ParticularEvent: {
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
export type MainStackParams = {
  AppStack: undefined;
  AuthStack: undefined;
  Splash: undefined;
  BookingStack: undefined;
};

export type AccountStackParams = {
  PersonalInformation: undefined;
  PaymentandCards: undefined;
  Saved: undefined;
  BookingHistory: undefined;
  SettingPage: undefined;
  AddCard: undefined;
};

export type SettingStackParams = {
  Language: undefined;
  ReportanIssue: undefined;
  SupportCenter: undefined;
  Faq: undefined;
  TermOfUSe: undefined;
  PrivacyPolicy: undefined;
};

export type AuthStackParams = {
  Login: undefined;
  LoginPhone: undefined;
  Smscode: undefined;
  NewPassword: undefined;
  LoginEmail: undefined;
  RestorePasswordEmail: undefined;
  RestorePasswordPhone: undefined;
  ConfigurationLink: undefined;
  Signup: undefined;
  EnterPhoneNumber: undefined;
  SignupSMS: undefined;
  EnterEmail: undefined;
  SignupConfiguration: undefined;
  SignupUserDetails: undefined;
};
