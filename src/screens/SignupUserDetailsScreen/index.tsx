import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { Text } from 'react-native-gesture-handler';
import InputField from '../../components/InputField';
import PrimaryButton from '../../components/PrimaryButton';
import TermsConditions from '../../components/Terms&Conditions';
import { useNavigation } from '@react-navigation/native';
import styles from './style';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';
import Header from '../../components/Header';

const SignupUserDetailsScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <KeyboardAvoidingView
      // eslint-disable-next-line react-native/no-inline-styles
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Layout>
        <Header back pagination slide={4} />
        <View style={styles.detailsContainer}>
          <Text style={styles.text1}>Greate to meet You!</Text>
          <Text style={styles.text2}>Sign up and let's get started</Text>
        </View>
        <View style={styles.inputFields}>
          <View style={styles.secondContainer}>
            <InputField placeHolder="First Name" />
            <InputField placeHolder="Last Name" />
          </View>
          <View style={styles.secondContainer}>
            <InputField placeHolder="Password" />
            <InputField placeHolder="Confirm Password" />
          </View>
        </View>

        <View style={styles.buttonContainer}>
          isPhone &&{' '}
          <PrimaryButton
            title="Sign Up"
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
