import { View, Text } from 'react-native';
import React from 'react';
import styles from './style';
import InputField from '../../components/InputField';
import PrimaryButton from '../../components/PrimaryButton';
import SignupButton from '../../components/SignupButton';
import ForgotPassword from '../../components/ForgotPassword';
import Orline from '../../components/Orline';
import Icons from '../../components/Icons';
import { useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';
import Header from '../../components/Header';

const LoginEmailScreen = () => {
  const navigation = useNavigation<any>();
  return (
    <Layout>
      <Header back />
      <View style={styles.detailsContainer}>
        <Text style={styles.text1}>Welcome Back!</Text>
        <Text style={styles.text2}>Sign in and let's get going</Text>
      </View>
      <View style={styles.inputContainer}>
        <InputField placeHolder="Enter the Email" />
        <InputField placeHolder="Password" />
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="Sign In"
          onPress={() => navigation.navigate(Route.AppStack)}
        />
      </View>
      <View style={styles.forgotSignupContainer}>
        <SignupButton onPress={() => navigation.navigate(Route.Signup)} />
        <ForgotPassword
          onPress={() => navigation.navigate(Route.RestorePasswordEmail)}
        />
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
