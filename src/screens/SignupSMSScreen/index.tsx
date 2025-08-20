import { View, TouchableOpacity } from 'react-native';
import React from 'react';
import styles from './style';
import { Text } from 'react-native-gesture-handler';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import Otp from '../../components/Otp/Otp';
import PrimaryButton from '../../components/PrimaryButton';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { AuthStackParams } from '../../navigation/types';
import en from '../../translations/en';

const SignupSMSScreen = () => {
  const navigation = useNavigation<NavigationProp<AuthStackParams>>();

  return (
    <Layout notScrolled>
      <Header slide={3} back pagination />
      <View style={styles.detailsContainer}>
        <Text style={styles.text1}>{en.phoneVerification.enterCode}</Text>
        <Text style={styles.text2}>{en.phoneVerification.codeNote}</Text>
      </View>
      <View style={styles.otpInput}>
        <Otp />
      </View>
      <View style={styles.secondContainer}>
        <Text style={styles.otpText1}>{en.phoneVerification.noCode}</Text>
        <TouchableOpacity>
          <Text style={styles.otpText2}>{en.common.resend}</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title={en.common.send}
          onPress={() => navigation.navigate(Route.SignupUserDetails)}
        />
      </View>
    </Layout>
  );
};

export default SignupSMSScreen;
