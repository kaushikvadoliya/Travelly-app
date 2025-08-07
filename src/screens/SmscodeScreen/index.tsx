import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import Otp from '../../components/Otp/Otp';
import PrimaryButton from '../../components/PrimaryButton';
import { useNavigation } from '@react-navigation/native';
import styles from './style';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';
import Header from '../../components/Header';

const SmscodeScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <Layout>
      <Header back />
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
          onPress={() => navigation.navigate(Route.NewPassword)}
        />
      </View>
    </Layout>
  );
};

export default SmscodeScreen;
