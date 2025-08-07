import { View, TouchableOpacity } from 'react-native';
import React from 'react';
import styles from './style';
import { Text } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';
import Otp from '../../components/Otp/Otp';
import PrimaryButton from '../../components/PrimaryButton';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';
import Header from '../../components/Header';

const SignupSMSScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <Layout>
      <Header slide={3} back pagination />
      <View style={styles.detailsContainer}>
        <Text style={styles.text1}>Enter the SMS code</Text>
        <Text style={styles.text2}>We have send to code to your phone</Text>
      </View>
      <View style={styles.otpInput}>
        <Otp />
      </View>
      <View style={styles.secondContainer}>
        <Text style={styles.otpText1}>Didn't receive an SMS code</Text>
        <TouchableOpacity>
          <Text style={styles.otpText2}>Resend</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="send"
          onPress={() => navigation.navigate(Route.SignupUserDetails)}
        />
      </View>
    </Layout>
  );
};

export default SignupSMSScreen;
