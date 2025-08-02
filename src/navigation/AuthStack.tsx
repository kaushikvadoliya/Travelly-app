import React from 'react'
import Onboarding from '../screens/OnBoarding'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import WelcomePage from '../screens/Welcome'
import SignupStack from './SignupSatck'
import LoginStack from './LoginStack'

const Stack = createNativeStackNavigator()

const AuthStack = () => {
  return (
    <Stack.Navigator screenOptions={{
      headerShown:false,
      }}>
      <Stack.Screen name='onboarding' component={Onboarding}/>
      <Stack.Screen name='Welcome' component={WelcomePage}
      options={{
        // animation:'ios_from_left'
      }}
      />
      <Stack.Screen name='Signup' component={SignupStack}/>
      <Stack.Screen name='Login' component={LoginStack}/>
    </Stack.Navigator>
       
  )
}

export default AuthStack