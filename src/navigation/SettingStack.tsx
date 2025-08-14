import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Route } from './Route';
import LanguageScreen from '../screens/LanguageScreen';
import ReportanIssueScreen from '../screens/ReportanIssueScreen';
import SupportCenterScreen from '../screens/SupportCenterScreen';
import FaqScreen from '../screens/FaqScreen';
import TermOfUseScreen from '../screens/TremOfUseScreeen';
import SettingScreeen from '../screens/SettingScreen';

const Stack = createNativeStackNavigator();

const SettingStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={Route.Setting} component={SettingScreeen} />

      <Stack.Screen name={Route.Language} component={LanguageScreen} />
      <Stack.Screen
        name={Route.ReportanIssue}
        component={ReportanIssueScreen}
      />

      <Stack.Screen
        name={Route.SupportCenter}
        component={SupportCenterScreen}
      />

      <Stack.Screen name={Route.Faq} component={FaqScreen} />

      <Stack.Screen name={Route.TermOfUSe} component={TermOfUseScreen} />

      <Stack.Screen name={Route.PrivacyPolicy} component={TermOfUseScreen} />
    </Stack.Navigator>
  );
};

export default SettingStack;
