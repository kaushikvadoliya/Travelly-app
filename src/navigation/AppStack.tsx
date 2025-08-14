import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faBell, faHome, faUser } from '@fortawesome/free-regular-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { faTicket } from '@fortawesome/free-solid-svg-icons/faTicket';
import BookingStack from './BookingStack';
import { Route } from './Route';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { color } from '../utils/color';
import AccountStack from './AccountStack';

const Tab = createBottomTabNavigator();

const AppStack = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarInactiveBackgroundColor: 'white',
        tabBarActiveTintColor: 'black',
        tabBarInactiveTintColor: 'black',
        tabBarItemStyle: {
          backgroundColor: color.yellow,
          borderColor: 'black',
          borderRadius: 40,
          marginTop: 18,
        },
        tabBarLabelPosition: 'beside-icon',
        tabBarLabelStyle: {
          fontWeight: '600',
          fontSize: 15,
        },

        tabBarShowLabel: false,
      }}
    >
      <Tab.Screen
        name={Route.Home}
        component={HomeScreen}
        options={{
          title: 'Home',
          // eslint-disable-next-line react/no-unstable-nested-components
          tabBarIcon: () => (
            <FontAwesomeIcon
              icon={faHome as IconProp}
              color="black"
              size={23}
            />
          ),
          tabBarStyle: {
            borderTopStartRadius: 20,
            borderTopEndRadius: 20,
            backgroundColor: '#fefefe',
            shadowOffset: { width: 5, height: 5 },
            shadowOpacity: 0.1,
            shadowColor: 'black',
          },
        }}
      />

      <Tab.Screen
        name={Route.Booking}
        component={BookingStack}
        options={({ route }) => {
          const routeName =
            getFocusedRouteNameFromRoute(route) ?? 'BookingHome';

          const hideTabbar =
            routeName === 'AllTrips' ||
            routeName === 'Filters' ||
            routeName === 'CulturalParis' ||
            routeName === 'TripsBooking' ||
            routeName === 'Hotels' ||
            routeName === 'ParticularHotel' ||
            routeName === 'BookingRoom' ||
            routeName === 'HotelBooking' ||
            routeName === 'Flights' ||
            routeName === 'TransportFilters' ||
            routeName === 'SelectedSeats' ||
            routeName === 'BoardingPass' ||
            routeName === 'Payment' ||
            routeName === 'Events' ||
            routeName === 'EventsFilters' ||
            routeName === 'ParticularEvent' ||
            routeName === 'EventTicket' ||
            routeName === 'Confirmation';
          return {
            title: 'Booking',
            tabBarStyle: hideTabbar
              ? { display: 'none' }
              : {
                  borderTopStartRadius: 20,
                  borderTopEndRadius: 20,
                  backgroundColor: '#fefefe',
                  shadowOffset: { width: 5, height: 5 },
                  shadowOpacity: 0.1,
                  shadowColor: 'black',
                },
            // eslint-disable-next-line react/no-unstable-nested-components
            tabBarIcon: () => (
              <FontAwesomeIcon
                icon={faTicket as IconProp}
                color="black"
                size={23}
              />
            ),
          };
        }}
      />
      <Tab.Screen
        name={Route.Notifications}
        component={NotificationsScreen}
        options={{
          title: 'Notifications',
          // eslint-disable-next-line react/no-unstable-nested-components
          tabBarIcon: () => (
            <FontAwesomeIcon
              icon={faBell as IconProp}
              color="black"
              size={23}
            />
          ),
          tabBarStyle: {
            borderTopStartRadius: 20,
            borderTopEndRadius: 20,
            backgroundColor: '#fefefe',
            shadowOffset: { width: 5, height: 5 },
            shadowOpacity: 0.1,
            shadowColor: 'black',
          },
        }}
      />

      <Tab.Screen
        name={Route.Account}
        component={AccountStack}
        options={{
          title: 'Account',
          // eslint-disable-next-line react/no-unstable-nested-components
          tabBarIcon: () => (
            <FontAwesomeIcon
              icon={faUser as IconProp}
              color="black"
              size={23}
            />
          ),
          tabBarStyle: {
            borderTopStartRadius: 20,
            borderTopEndRadius: 20,
            backgroundColor: '#fefefe',
            shadowOffset: { width: 5, height: 5 },
            shadowOpacity: 0.2,
            shadowColor: 'black',
          },
        }}
      />
    </Tab.Navigator>
  );
};

export default AppStack;
