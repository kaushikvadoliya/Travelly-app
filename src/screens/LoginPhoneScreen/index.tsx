import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { ScrollView } from 'react-native-gesture-handler';
import BackButton from '../../components/BackButtonImage';
import styles from './style';
import { useNavigation } from '@react-navigation/native';
import InputField from '../../components/InputField';
import PrimaryButton from '../../components/PrimaryButton';
import ForgotPassword from '../../components/ForgotPassword';
import SignupButton from '../../components/SignupButton';
import Orline from '../../components/Orline';
import Icons from '../../components/Icons';
import { Route } from '../../navigation/Route';
import { SafeAreaView } from 'react-native-safe-area-context';

const LoginPhoneScreen = () => {
  const navigation = useNavigation<any>();

  const backScreen = () => {
    navigation.goBack();
  };
  return (
    <ScrollView style={styles.container}>
      <SafeAreaView>
        <TouchableOpacity style={styles.backButton} onPress={backScreen}>
          <BackButton />
        </TouchableOpacity>
        <View style={styles.detailsContainer}>
          <Text style={styles.text1}>Welcome Back!</Text>
          <Text style={styles.text2}>Sign in and let's get going</Text>
        </View>
        <View style={styles.inputContainer}>
          <InputField placeHolder="Enter the number" />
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
            onPress={() => navigation.navigate(Route.ForgotPhonePage1)}
          />
        </View>
        <View style={styles.lineContainer}>
          <Orline />
        </View>
        <View style={styles.iconContainer}>
          <Icons />
        </View>
      </SafeAreaView>
    </ScrollView>
  );
};

export default LoginPhoneScreen;
