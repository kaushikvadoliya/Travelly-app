import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BookingScreen from '../screens/BookingScreen';
import { Route } from './Route';
import TripBooking from '../screens/TripBookingScreen';
import AllTrips from '../screens/AllTrips';
import CulturalParisScreen from '../screens/CulturalParisScreen';
import TripsBookingScreen from '../screens/TripsBookingScreen';
import FilterScreen from '../screens/FilterScreen';
import ApartmentBookingScreen from '../screens/ApartmentBookingScreen';
import HotelsScreen from '../screens/HotelsScreen';
import ParticularHotelScreen from '../screens/ParticularHotelScreen';
import BookingRoomScrren from '../screens/BookingRoomScreen';
import HotelBookingScreen from '../screens/HotelBookingScreen';
import TransportBookingScreen from '../screens/TransportBookingScrren';
import FlightsScreen from '../screens/FlightsScreen';
import TransportFiltersScreen from '../screens/TransportFiltersScreen';
import SelectedSeatsScreen from '../screens/SelectedSeatsScreen';
import BoardingPassScreen from '../screens/BoardingPassScreen';
import PaymentScreen from '../screens/PaymentScreen';
import ConfirmationScreeen from '../screens/ConfirmationScreen';
import EventBookingScreen from '../screens/EventBookingScreen';
import EventsScreen from '../screens/EventsScreen';
import EventsFiltersScreen from '../screens/EventFiltersScreen';
import ParticularEventScreeen from '../screens/ParticularEventScreen';
import EventTicketScreen from '../screens/EventTicketScreen';
const Stack = createNativeStackNavigator();

const BookingStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        fullScreenGestureEnabled: true,
      }}
    >
      <Stack.Screen name={Route.BookingScreen} component={BookingScreen} />

      {/* Trips */}

      <Stack.Screen name={Route.TripBooking} component={TripBooking} />
      <Stack.Screen name={Route.AllTrips} component={AllTrips} />
      <Stack.Screen
        name={Route.Filters}
        component={FilterScreen}
        options={{
          fullScreenGestureEnabled: false,
        }}
      />
      <Stack.Screen
        name={Route.CulturalParis}
        component={CulturalParisScreen}
      />
      <Stack.Screen name={Route.TripsBooking} component={TripsBookingScreen} />

      {/* Hotels */}

      <Stack.Screen
        name={Route.ApartmentBooking}
        component={ApartmentBookingScreen}
      />
      <Stack.Screen name={Route.Hotels} component={HotelsScreen} />
      <Stack.Screen
        name={Route.ParticularHotel}
        component={ParticularHotelScreen}
      />
      <Stack.Screen name={Route.BookingRoom} component={BookingRoomScrren} />
      <Stack.Screen name={Route.HotelBooking} component={HotelBookingScreen} />

      {/* Transport */}

      <Stack.Screen
        name={Route.TransportBooking}
        component={TransportBookingScreen}
      />
      <Stack.Screen name={Route.Flights} component={FlightsScreen} />
      <Stack.Screen
        name={Route.TransportFilters}
        component={TransportFiltersScreen}
        options={{
          fullScreenGestureEnabled: false,
        }}
      />
      <Stack.Screen
        name={Route.SelectedSeats}
        component={SelectedSeatsScreen}
      />
      <Stack.Screen name={Route.BoardingPass} component={BoardingPassScreen} />

      {/* Events */}
      <Stack.Screen name={Route.EventBooking} component={EventBookingScreen} />
      <Stack.Screen name={Route.Events} component={EventsScreen} />
      <Stack.Screen
        name={Route.EventsFilters}
        component={EventsFiltersScreen}
        options={{
          fullScreenGestureEnabled: false,
        }}
      />
      <Stack.Screen
        name={Route.ParticularEvent}
        component={ParticularEventScreeen}
      />

      <Stack.Screen name={Route.Payment} component={PaymentScreen} />

      <Stack.Screen name={Route.EventTicket} component={EventTicketScreen} />

      <Stack.Screen name={Route.Confirmation} component={ConfirmationScreeen} />
    </Stack.Navigator>
  );
};

export default BookingStack;
