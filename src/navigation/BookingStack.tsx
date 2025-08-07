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
import HotelFilterScreen from '../screens/HotelsFilterScreen';
import ParticularHotelScreen from '../screens/ParticularHotelScreen';
import BookingRoomScrren from '../screens/BookingRoomScreen';
import HotelBookingScreen from '../screens/HotelBookingScreen';
const Stack = createNativeStackNavigator();

const BookingStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={Route.BookingScreen} component={BookingScreen} />

      {/* Trips */}

      <Stack.Screen name={Route.TripBooking} component={TripBooking} />
      <Stack.Screen name={Route.AllTrips} component={AllTrips} />
      <Stack.Screen name={Route.Filters} component={FilterScreen} />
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
      <Stack.Screen name={Route.HotelFilter} component={HotelFilterScreen} />
      <Stack.Screen
        name={Route.ParticularHotel}
        component={ParticularHotelScreen}
      />
      <Stack.Screen name={Route.BookingRoom} component={BookingRoomScrren} />
      <Stack.Screen name={Route.HotelBooking} component={HotelBookingScreen} />
    </Stack.Navigator>
  );
};

export default BookingStack;
