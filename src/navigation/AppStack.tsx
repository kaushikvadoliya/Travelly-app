/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react/no-unstable-nested-components */
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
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
import { Text } from 'react-native';
import HomeStackNavigation from './HomeStackNavigation';
import en from '../translations/en';

const Tab = createBottomTabNavigator();

const AppStack = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarInactiveBackgroundColor: color.white,
        tabBarActiveTintColor: color.black,
        tabBarInactiveTintColor: color.black,
        tabBarItemStyle: {
          backgroundColor: color.yellow,
          borderColor: color.black,
          borderRadius: 10,
          marginTop: 18,
          height: '60%',
        },
        tabBarStyle: {
          width: 'auto',
        },
        tabBarLabelPosition: 'beside-icon',
      }}
    >
      <Tab.Screen
        name={Route.HomeStack}
        component={HomeStackNavigation}
        options={{
          tabBarIcon: () => (
            <FontAwesomeIcon
              icon={faHome as IconProp}
              color={color.black}
              size={23}
            />
          ),
          tabBarLabel: ({ focused }) =>
            focused ? (
              <Text
                style={{
                  fontWeight: '600',
                  paddingLeft: 5,
                }}
              >
                {en.common.home}
              </Text>
            ) : undefined,
          tabBarStyle: {
            borderTopStartRadius: 20,
            borderTopEndRadius: 20,
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.3,
            shadowRadius: 3,
            shadowColor: color.black,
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
            tabBarStyle: hideTabbar
              ? { display: 'none' }
              : {
                  borderTopStartRadius: 20,
                  borderTopEndRadius: 20,
                  shadowOffset: { width: 0, height: 0 },
                  shadowOpacity: 0.3,
                  shadowRadius: 3,
                  shadowColor: color.black,
                },
            tabBarLabel: ({ focused }) =>
              focused ? (
                <Text style={{ fontWeight: '600', paddingLeft: 5 }}>
                  {en.common.booking}
                </Text>
              ) : undefined,
            tabBarIcon: () => (
              <FontAwesomeIcon
                icon={faTicket as IconProp}
                color={color.black}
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
          tabBarIcon: () => (
            <FontAwesomeIcon
              icon={faBell as IconProp}
              color={color.black}
              size={23}
            />
          ),
          tabBarLabel: ({ focused }) =>
            focused ? (
              <Text style={{ fontWeight: '600', paddingLeft: 5 }}>
                {en.common.notifications}
              </Text>
            ) : undefined,
          tabBarStyle: {
            borderTopStartRadius: 20,
            borderTopEndRadius: 20,
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.3,
            shadowRadius: 3,
            shadowColor: color.black,
          },
        }}
      />

      <Tab.Screen
        name={Route.Account}
        component={AccountStack}
        options={{
          tabBarIcon: () => (
            <FontAwesomeIcon
              icon={faUser as IconProp}
              color={color.black}
              size={23}
            />
          ),
          tabBarLabel: ({ focused }) =>
            focused ? (
              <Text style={{ fontWeight: '600', paddingLeft: 5 }}>
                {en.accountScreen.header}
              </Text>
            ) : undefined,
          tabBarStyle: {
            borderTopStartRadius: 20,
            borderTopEndRadius: 20,
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.3,
            shadowRadius: 3,
            shadowColor: color.black,
          },
        }}
      />
    </Tab.Navigator>
  );
};

export default AppStack;
