import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import Otp from '../../components/Otp/Otp';
import PrimaryButton from '../../components/PrimaryButton';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import styles from './style';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { AuthStackParams } from '../../navigation/types';
import en from '../../translations/en';

const SmscodeScreen = () => {
  const navigation = useNavigation<NavigationProp<AuthStackParams>>();

  return (
    <Layout>
      <Header back />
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
          onPress={() => navigation.navigate(Route.NewPassword)}
        />
      </View>
    </Layout>
  );
};

export default SmscodeScreen;
