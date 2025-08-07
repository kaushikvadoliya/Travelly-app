import { Image, View } from 'react-native';
import React from 'react';
import PrimaryButton from '../../components/PrimaryButton';
import styles from './style';
import SecondaryButton from '../../components/SecondaryButton';
import { useNavigation } from '@react-navigation/native';
import { Icon } from '../../utils/Icons';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';

const WelcomePage = () => {
  const navigation = useNavigation<any>();

  const signup = () => {
    navigation.navigate(Route.Signup, { login: false });
  };

  const login = () => {
    navigation.navigate(Route.Login, { login: true });
  };

  return (
    <Layout>
      <View style={styles.logoContainer}>
        <Image style={styles.logo} source={Icon.logo} />
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton title="Sign Up" onPress={signup} />
        <SecondaryButton title="Login" onPress={login} />
      </View>
    </Layout>
  );
};

export default WelcomePage;
