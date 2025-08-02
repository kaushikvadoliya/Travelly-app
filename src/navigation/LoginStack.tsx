import { createNativeStackNavigator } from "@react-navigation/native-stack"
import LoginScreen from "../screens/LoginScreen";
import ForgotPhoneScreen1 from "../screens/ForgotPhoneScreen1";
import ForgotPhoneScreen2 from "../screens/ForgotPhoneScreen2";
import ForgotPhoneScreen3 from "../screens/ForgotPhoneScreen3";
import LoginPhoneScreen from "../screens/LoginPhoneScreen";
import LoginEmailScreen from "../screens/LoginEmailScreen";
import ForgotEmailScreen1 from "../screens/ForgotEmailScreen1";
import ForgotEmailScreen2 from "../screens/ForgotEmailScreen2";
import ForgotEmailScreen3 from "../screens/ForgotEmailScreen3";

const Stack = createNativeStackNavigator();

const LoginStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown:false}}>
      <Stack.Screen name="LoginPage" component={LoginScreen}/>
      <Stack.Screen name="LoginPhone" component={LoginPhoneScreen}/>
      <Stack.Screen name="ForgotPhonePage1" component={ForgotPhoneScreen1}/>
      <Stack.Screen name="ForgotPhonePage2" component={ForgotPhoneScreen2}/>
      <Stack.Screen name="ForgotPhonePage3" component={ForgotPhoneScreen3}/>
      <Stack.Screen name="LoginEmail" component={LoginEmailScreen}/>
      <Stack.Screen name="ForgotEmailPage1" component={ForgotEmailScreen1}/>
      <Stack.Screen name="ForgotEmailPage2" component={ForgotEmailScreen2}/>
      <Stack.Screen name="ForgotEmailPage3" component={ForgotEmailScreen3}/>
    </Stack.Navigator>
  )
}

export default LoginStack