import { createNativeStackNavigator } from "@react-navigation/native-stack"
import SignupScreen from "../screens/SignupScreen"
import SignupPhoneScreen1 from "../screens/SignupPhoneScreen1"
import SignupPhoneScreen2 from "../screens/SignupPhoneScreen2"
import SignupPhoneScreen3 from "../screens/SignupPhoneScreen3"
import SignupEmailScreen1 from "../screens/SignupEmailScreen1"
import SignupEmailScreen2 from "../screens/SignupEmailScreen2"
import SignupEmailScreen3 from "../screens/SignupEmailScreen3"

const Stack = createNativeStackNavigator()

const SignupStack = () => {
  return (
    <Stack.Navigator screenOptions={{
      headerShown:false,
      }}>
        <Stack.Screen name="Signup" component={SignupScreen}/>
        <Stack.Screen name="SignupPhone1" component={SignupPhoneScreen1}/>
        <Stack.Screen name="SignupPhone2" component={SignupPhoneScreen2}/>
        <Stack.Screen name="SignupPhone3" component={SignupPhoneScreen3}/>
        <Stack.Screen name="SignupEmail1" component={SignupEmailScreen1}/>
        <Stack.Screen name="SignupEmail2" component={SignupEmailScreen2}/>
        <Stack.Screen name="SignupEmail3" component={SignupEmailScreen3}/>
    </Stack.Navigator>
  )
}

export default SignupStack