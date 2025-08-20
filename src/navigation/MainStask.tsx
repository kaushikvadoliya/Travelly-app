import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../screens/SplashScreen';
import AuthStack from './AuthStack';
import AppStack from './AppStack';
import { Route } from './Route';
import BookingStack from './BookingStack';

const Stack = createNativeStackNavigator();

const MainStask = () => {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      // initialRouteName={Route.AppStack}
    >
      <Stack.Screen name={Route.Splash} component={SplashScreen} />
      <Stack.Screen name={Route.AuthStack} component={AuthStack} />
      <Stack.Screen name={Route.AppStack} component={AppStack} />
      <Stack.Screen name={Route.BookingStack} component={BookingStack} />
    </Stack.Navigator>
  );
};

export default MainStask;
