import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import TopStackTripsScreen from '../screens/TopStackTripsScreen';
import TopStackHotelsScreen from '../screens/TopStackHotelsScreen';
import TopStackFlightsScreen from '../screens/TopStackFlightsScreen';
import TopStackEventsScreen from '../screens/TopStackEventsScreen';
import { Route } from './Route';
import Layout from '../components/Layout';
import Header from '../components/Header';
import { color } from '../utils/color';
import { Platform } from 'react-native';
import en from '../translations/en';

const Tab = createMaterialTopTabNavigator();

const SavedStack = () => {
  return (
    <Layout notScrolled>
      <Header back text={en.accountScreen.saved} />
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
          name={Route.TopStackTrips}
          component={TopStackTripsScreen}
          options={{
            tabBarLabel: en.common.trips,
          }}
        />
        <Tab.Screen
          name={Route.TopStackHotels}
          component={TopStackHotelsScreen}
          options={{
            tabBarLabel: en.common.hotel,
          }}
        />
        <Tab.Screen
          name={Route.TopStackFlights}
          component={TopStackFlightsScreen}
          options={{
            tabBarLabel: en.common.transport,
          }}
        />
        <Tab.Screen
          name={Route.TopStackEvents}
          component={TopStackEventsScreen}
          options={{
            tabBarLabel: en.common.events,
          }}
        />
      </Tab.Navigator>
    </Layout>
  );
};

export default SavedStack;
