import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Route } from './Route';
import TripBooking from '../screens/TripBookingScreen';

import ApartmentBookingScreen from '../screens/ApartmentBookingScreen';

import TransportBookingScreen from '../screens/TransportBookingScrren';

import EventBookingScreen from '../screens/EventBookingScreen';

import HomeScreen from '../screens/HomeScreen';
const Stack = createNativeStackNavigator();

const HomeStackNavigation = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        fullScreenGestureEnabled: true,
      }}
    >
      <Stack.Screen name={Route.Home} component={HomeScreen} />
      {/* Trips */}

      <Stack.Screen name={Route.TripBooking} component={TripBooking} />

      {/* Hotels */}

      <Stack.Screen
        name={Route.ApartmentBooking}
        component={ApartmentBookingScreen}
      />

      {/* Transport */}

      <Stack.Screen
        name={Route.TransportBooking}
        component={TransportBookingScreen}
      />

      {/* Events */}
      <Stack.Screen name={Route.EventBooking} component={EventBookingScreen} />
    </Stack.Navigator>
  );
};

export default HomeStackNavigation;
