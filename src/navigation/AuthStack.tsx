import React from 'react';
import Onboarding from '../screens/OnBoarding';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomePage from '../screens/WelcomeScreen';
import SignupStack from './SignupSatck';
import LoginStack from './LoginStack';
import { Route } from './Route';

const Stack = createNativeStackNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name={Route.onBoarding} component={Onboarding} />
      <Stack.Screen
        name={Route.Welcome}
        component={WelcomePage}
        options={
          {
            // animation:'ios_from_left'
          }
        }
      />
      <Stack.Screen name={Route.Signup} component={SignupStack} />
      <Stack.Screen name={Route.Login} component={LoginStack} />
    </Stack.Navigator>
  );
};

export default AuthStack;
