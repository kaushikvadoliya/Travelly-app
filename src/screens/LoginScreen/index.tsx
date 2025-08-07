import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import PrimaryIcon from '../../components/PrimaryIcon';
import Orline from '../../components/Orline';
import Icons from '../../components/Icons';
import { useNavigation } from '@react-navigation/native';
import styles from './style';
import { Icon } from '../../utils/Icons';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
const LoginScreen = () => {
  const navigation = useNavigation<any>();
  return (
    <Layout>
      <Header back />
      <View style={styles.secondContainer}>
        <Text style={styles.text}>Choose the Login method</Text>

        <View style={styles.buttonContainer}>
          <PrimaryIcon
            icon={Icon.phone}
            onPress={() => navigation.navigate(Route.LoginPhone)}
          />
          <PrimaryIcon
            icon={Icon.email}
            onPress={() => navigation.navigate(Route.LoginEmail)}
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
        <Text style={styles.text1}>Haven't account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate(Route.Signup)}>
          <Text style={styles.text2}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </Layout>
  );
};

export default LoginScreen;
