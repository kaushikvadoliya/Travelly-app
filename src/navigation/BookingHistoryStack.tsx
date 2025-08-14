import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { Route } from './Route';
import Layout from '../components/Layout';
import Header from '../components/Header';
import { color } from '../utils/color';
import { Platform } from 'react-native';
import TripsHistoryScreen from '../screens/TripsHistoryScreen';
import HotelsHistoryScreen from '../screens/HotelsHistoryScreen';
import FlightsHistoryScreen from '../screens/FlightsHistoryScreen';
import EventsHistoryScreen from '../screens/EventsHistoryScreen';

const Tab = createMaterialTopTabNavigator();

const BookingHistoryStack = () => {
  return (
    <Layout notScrolled>
      <Header back text="Booking History" />
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: color.primary,
          tabBarInactiveTintColor: color.grey,
          tabBarLabelStyle: {
            fontSize: Platform.OS === 'ios' ? 15 : 18,
            fontWeight: '800',
            width: 100,
          },
          tabBarStyle: {
            backgroundColor: color.backgroudcolor,
            shadowOpacity: 0,
            elevation: 0,
          },
          tabBarIndicatorStyle: {
            backgroundColor: color.backgroudcolor,
          },
        }}
      >
        <Tab.Screen
          name={Route.TripsHistory}
          component={TripsHistoryScreen}
          options={{
            tabBarLabel: 'Trips',
          }}
        />
        <Tab.Screen
          name={Route.HotelsHistroy}
          component={HotelsHistoryScreen}
          options={{
            tabBarLabel: 'Hotels',
          }}
        />
        <Tab.Screen
          name={Route.FlightsHistory}
          component={FlightsHistoryScreen}
          options={{
            tabBarLabel: 'Transport',
          }}
        />
        <Tab.Screen
          name={Route.EventsHistory}
          component={EventsHistoryScreen}
          options={{
            tabBarLabel: 'Events',
          }}
        />
      </Tab.Navigator>
    </Layout>
  );
};

export default BookingHistoryStack;
