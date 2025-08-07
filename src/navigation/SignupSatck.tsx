import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SignupScreen from '../screens/SignupScreen';
import EnterPhoneNumberScreen from '../screens/EnterPhoneNumberScreen';
import EnterEmailScreen from '../screens/EnterEmailScreen';
import { Route } from './Route';
import SignupConfigurationScreen from '../screens/SignupConfigurationScreen';
import SignupSMSScreen from '../screens/SignupSMSScreen';
import SignupUserDetailsScreen from '../screens/SignupUserDetailsScreen';

const Stack = createNativeStackNavigator();

const SignupStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name={Route.Signup} component={SignupScreen} />
      <Stack.Screen
        name={Route.EnterPhoneNumber}
        component={EnterPhoneNumberScreen}
      />
      <Stack.Screen name={Route.SignupSMS} component={SignupSMSScreen} />
      <Stack.Screen name={Route.EnterEmail} component={EnterEmailScreen} />
      <Stack.Screen
        name={Route.SignupConfiguration}
        component={SignupConfigurationScreen}
      />
      <Stack.Screen
        name={Route.SignupUserDetails}
        component={SignupUserDetailsScreen}
      />
    </Stack.Navigator>
  );
};

export default SignupStack;
