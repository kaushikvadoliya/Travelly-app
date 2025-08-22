import { View, Text } from 'react-native';
import React from 'react';
import styles from './style';
import InputField from '../../components/InputField';
import PrimaryButton from '../../components/PrimaryButton';
import SignupButton from '../../components/SignupButton';
import ForgotPassword from '../../components/ForgotPassword';
import Orline from '../../components/Orline';
import Icons from '../../components/Icons';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { AuthStackParams, MainStackParams } from '../../navigation/types';
import en from '../../translations/en';

const LoginEmailScreen = () => {
  const navigation =
    useNavigation<NavigationProp<MainStackParams & AuthStackParams>>();

  return (
    <Layout>
      <Header back />
      <View style={styles.mainContainer}>
        <View style={styles.detailsContainer}>
          <Text style={styles.welcome}>{en.signinForm.welcomeBack}</Text>
          <Text style={styles.going}>{en.signinForm.subText}</Text>
        </View>
        <View style={styles.inputContainer}>
          <InputField placeHolder={en.signinForm.email} />
          <InputField placeHolder={en.signinForm.password} />
        </View>
        <View style={styles.buttonContainer}>
          <PrimaryButton
            title={en.signinForm.button}
            onPress={() => navigation.navigate(Route.AppStack)}
          />
        </View>
        <View style={styles.forgotSignupContainer}>
          <SignupButton onPress={() => navigation.navigate(Route.Signup)} />
          <ForgotPassword
            onPress={() => navigation.navigate(Route.RestorePasswordEmail)}
          />
        </View>
      </View>
      <View style={styles.lineContainer}>
        <Orline />
      </View>
      <View style={styles.iconContainer}>
        <Icons />
      </View>
    </Layout>
  );
};

export default LoginEmailScreen;
