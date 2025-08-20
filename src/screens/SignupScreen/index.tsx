import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import styles from './style';
import PrimaryIcon from '../../components/PrimaryIcon';
import Orline from '../../components/Orline';
import Icons from '../../components/Icons';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { faEnvelope } from '@fortawesome/free-regular-svg-icons';
import { faPhone } from '@fortawesome/free-solid-svg-icons/faPhone';
import en from '../../translations/en';
import { AuthStackParams } from '../../navigation/types';

const SignupScreen = () => {
  const navigation = useNavigation<NavigationProp<AuthStackParams>>();
  return (
    <Layout notScrolled>
      <Header pagination slide={1} back />
      <View style={styles.secondContainer}>
        <Text style={styles.text}>{en.auth.chooseMethod}</Text>

        <View style={styles.buttonContainer}>
          <PrimaryIcon
            icon={faPhone}
            onPress={() => navigation.navigate(Route.EnterPhoneNumber)}
          />
          <PrimaryIcon
            icon={faEnvelope}
            onPress={() => navigation.navigate(Route.EnterEmail)}
          />
        </View>
      </View>
      <Orline />
      <View style={styles.logoContainer}>
        <Icons />
      </View>
      <View style={styles.detailsContainer}>
        <Text style={styles.text1}>{en.auth.haveAccount}</Text>
        <TouchableOpacity onPress={() => navigation.navigate(Route.Login)}>
          <Text style={styles.text2}>{en.auth.signIn}</Text>
        </TouchableOpacity>
      </View>
    </Layout>
  );
};

export default SignupScreen;
