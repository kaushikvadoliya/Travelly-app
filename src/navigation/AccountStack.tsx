import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AccountScreen from '../screens/AccountScreen';
import { Route } from './Route';
import PersonalInformationScreen from '../screens/PersonalInformationScreen';
import PaymentandCardsScreen from '../screens/PaymentandCardsScreen';
import AddCardScreen from '../screens/AddCardScreen';
import SavedStack from './SavedStack';
import BookingHistoryStack from './BookingHistoryStack';
import SettingStack from './SettingStack';

const Stack = createNativeStackNavigator();

const AccountStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={Route.Account} component={AccountScreen} />
      <Stack.Screen
        name={Route.PersonalInformation}
        component={PersonalInformationScreen}
      />
      <Stack.Screen
        name={Route.PaymentandCards}
        component={PaymentandCardsScreen}
      />
      <Stack.Screen name={Route.Saved} component={SavedStack} />
      <Stack.Screen
        name={Route.BookingHistory}
        component={BookingHistoryStack}
      />
      <Stack.Screen name={Route.SettingPage} component={SettingStack} />
      <Stack.Screen name={Route.AddCard} component={AddCardScreen} />
    </Stack.Navigator>
  );
};

export default AccountStack;
