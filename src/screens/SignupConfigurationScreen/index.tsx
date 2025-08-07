import { View, TouchableOpacity } from 'react-native';
import React from 'react';
import { Text } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';
import styles from './style';
import PrimaryButton from '../../components/PrimaryButton';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';
import Header from '../../components/Header';

const SignupConfigurationScreen = () => {
  const navigation = useNavigation<any>();
  return (
    <Layout>
      <Header back pagination slide={3} />
      <View style={styles.detailsContainer}>
        <View style={styles.headerContainer}>
          <Text style={styles.text1}>Check your email for a</Text>
          <Text style={styles.text1}>configuration link</Text>
        </View>
        <Text style={styles.text2}>We have send the link to your email</Text>
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="Open email"
          onPress={() => navigation.navigate(Route.SignupUserDetails)}
        />
      </View>
      <View style={styles.secondContainer}>
        <Text style={styles.otpText1}>Didn't receive an configurtion link</Text>
        <TouchableOpacity>
          <Text style={styles.otpText2}>Resend</Text>
        </TouchableOpacity>
      </View>
    </Layout>
  );
};

export default SignupConfigurationScreen;
