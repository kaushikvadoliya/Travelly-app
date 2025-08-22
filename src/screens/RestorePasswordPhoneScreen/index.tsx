import { View, Text } from 'react-native';
import React from 'react';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import styles from './style';
import InputField from '../../components/InputField';
import PrimaryButton from '../../components/PrimaryButton';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { AuthStackParams } from '../../navigation/types';
import en from '../../translations/en';

const RestorePasswordPhoneScreen = () => {
  const navigation = useNavigation<NavigationProp<AuthStackParams>>();

  return (
    <Layout>
      <Header back />
      <View style={styles.mainContainer}>
        <View style={styles.detailsContainer}>
          <Text style={styles.restore}>{en.restorePassword.title}</Text>
          <Text style={styles.enter}>{en.restorePassword.subTextPhone}</Text>
        </View>
        <View style={styles.container}>
          <InputField placeHolder={en.auth.phone} />
          <PrimaryButton
            title={en.common.send}
            onPress={() => navigation.navigate(Route.Smscode)}
          />
        </View>
      </View>
    </Layout>
  );
};

export default RestorePasswordPhoneScreen;
