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
      <View style={styles.detailsContainer}>
        <Text style={styles.text1}>{en.restorePassword.title}</Text>
        <Text style={styles.text2}>{en.restorePassword.subTextPhone}</Text>
      </View>
      <View style={styles.secondContainer}>
        <InputField placeHolder={en.auth.phone} />
        <PrimaryButton
          title={en.common.send}
          onPress={() => navigation.navigate(Route.Smscode)}
        />
      </View>
    </Layout>
  );
};

export default RestorePasswordPhoneScreen;
