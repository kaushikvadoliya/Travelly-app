import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import RestorePasswordPhoneScreen from '../screens/RestorePasswordPhoneScreen';
import SmscodeScreen from '../screens/SmscodeScreen';
import LoginPhoneScreen from '../screens/LoginPhoneScreen';
import LoginEmailScreen from '../screens/LoginEmailScreen';
import RestorePasswordEmailScreen from '../screens/RestorePasswordEmailScreen';
import ConfigurationScreen from '../screens/ConfigurationLinkScreen';
import NewPasswordScreen from '../screens/NewPasswordScreen';
import { Route } from './Route';

const Stack = createNativeStackNavigator();

const LoginStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={Route.LoginPage} component={LoginScreen} />
      <Stack.Screen name={Route.LoginPhone} component={LoginPhoneScreen} />
      <Stack.Screen
        name={Route.RestorePasswordPhone}
        component={RestorePasswordPhoneScreen}
      />
      <Stack.Screen name={Route.Smscode} component={SmscodeScreen} />
      <Stack.Screen name={Route.NewPassword} component={NewPasswordScreen} />
      <Stack.Screen name={Route.LoginEmail} component={LoginEmailScreen} />
      <Stack.Screen
        name={Route.RestorePasswordEmail}
        component={RestorePasswordEmailScreen}
      />
      <Stack.Screen
        name={Route.ConfigurationLink}
        component={ConfigurationScreen}
      />
    </Stack.Navigator>
  );
};

export default LoginStack;
