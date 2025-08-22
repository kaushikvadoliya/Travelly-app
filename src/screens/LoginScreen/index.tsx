import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import PrimaryIcon from '../../components/PrimaryIcon';
import Orline from '../../components/Orline';
import Icons from '../../components/Icons';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import styles from './style';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { faPhone } from '@fortawesome/free-solid-svg-icons/faPhone';
import { faEnvelope } from '@fortawesome/free-regular-svg-icons';
import { AuthStackParams } from '../../navigation/types';
import en from '../../translations/en';

const LoginScreen = () => {
  const navigation = useNavigation<NavigationProp<AuthStackParams>>();
  return (
    <Layout>
      <Header back />
      <View style={styles.container}>
        <Text style={styles.text}>{en.auth.chooseLogin}</Text>

        <View style={styles.buttonContainer}>
          <PrimaryIcon
            icon={faPhone}
            onPress={() => navigation.navigate(Route.LoginPhone)}
          />
          <PrimaryIcon
            icon={faEnvelope}
            onPress={() => navigation.navigate(Route.LoginEmail)}
          />
        </View>
      </View>
      <Orline />
      <View style={styles.iconContainer}>
        <Icons />
      </View>
      <View style={styles.detailsContainer}>
        <Text style={styles.createAccount}>{en.auth.noAccount}</Text>
        <TouchableOpacity onPress={() => navigation.navigate(Route.Signup)}>
          <Text style={styles.signup}>{en.auth.signUp}</Text>
        </TouchableOpacity>
      </View>
    </Layout>
  );
};

export default LoginScreen;
