import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from './style';
import PrimaryIcon from '../../components/PrimaryIcon';
import Orline from '../../components/Orline';
import Icons from '../../components/Icons';
import { Icon } from '../../utils/Icons';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';
import Header from '../../components/Header';

const SignupScreen = () => {
  const navigation = useNavigation<any>();
  return (
    <Layout>
      <Header pagination slide={1} back />
      <View style={styles.secondContainer}>
        <Text style={styles.text}>Choose the sign up method</Text>

        <View style={styles.buttonContainer}>
          <PrimaryIcon
            icon={Icon.phone}
            onPress={() => navigation.navigate(Route.EnterPhoneNumber)}
          />
          <PrimaryIcon
            icon={Icon.email}
            onPress={() => navigation.navigate(Route.EnterEmail)}
          />
        </View>
      </View>
      <View style={styles.orline}>
        <Orline />
      </View>
      <View style={styles.logoContainer}>
        <Icons />
      </View>
      <View style={styles.detailsContainer}>
        <Text style={styles.text1}>Have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate(Route.Login)}>
          <Text style={styles.text2}>Sign in</Text>
        </TouchableOpacity>
      </View>
    </Layout>
  );
};

export default SignupScreen;
