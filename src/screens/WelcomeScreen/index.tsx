import { Image, View } from 'react-native';
import React from 'react';
import PrimaryButton from '../../components/PrimaryButton';
import styles from './style';
import SecondaryButton from '../../components/SecondaryButton';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { Icon } from '../../utils/Icons';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';
import { AuthStackParams } from '../../navigation/types';
import en from '../../translations/en';

const WelcomePage = () => {
  const navigation = useNavigation<NavigationProp<AuthStackParams>>();

  const signup = () => {
    navigation.navigate(Route.Signup);
  };

  const login = () => {
    navigation.navigate(Route.Login);
  };

  return (
    <Layout notScrolled>
      <View style={styles.logoContainer}>
        <Image style={styles.logo} source={Icon.logo} />
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton title={en.auth.signUp} onPress={signup} />
        <SecondaryButton title={en.auth.login} onPress={login} />
      </View>
    </Layout>
  );
};

export default WelcomePage;
