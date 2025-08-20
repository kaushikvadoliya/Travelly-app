import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { Text } from 'react-native-gesture-handler';
import InputField from '../../components/InputField';
import PrimaryButton from '../../components/PrimaryButton';
import TermsConditions from '../../components/Terms&Conditions';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import styles from './style';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { MainStackParams } from '../../navigation/types';
import en from '../../translations/en';

const SignupUserDetailsScreen = () => {
  const navigation = useNavigation<NavigationProp<MainStackParams>>();

  return (
    <KeyboardAvoidingView
      style={styles.keyboard}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Layout notScrolled>
        <Header back pagination slide={4} />
        <View style={styles.detailsContainer}>
          <Text style={styles.text1}>{en.common.greet}</Text>
          <Text style={styles.text2}>{en.signinForm.subText}</Text>
        </View>
        <View style={styles.inputFields}>
          <View style={styles.secondContainer}>
            <InputField placeHolder={en.signupForm.firstName} />
            <InputField placeHolder={en.signupForm.lastName} />
          </View>
          <View style={styles.secondContainer}>
            <InputField placeHolder={en.signupForm.password} />
            <InputField placeHolder={en.signupForm.confirmPassword} />
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <PrimaryButton
            title={en.auth.signUp}
            onPress={() => navigation.navigate(Route.AppStack)}
          />
        </View>
        <View style={styles.termsConditionsContainer}>
          <TermsConditions />
        </View>
      </Layout>
    </KeyboardAvoidingView>
  );
};

export default SignupUserDetailsScreen;
