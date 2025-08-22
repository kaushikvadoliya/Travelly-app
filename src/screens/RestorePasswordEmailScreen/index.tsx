import React from 'react';
import { View } from 'react-native';
import { Text } from 'react-native-gesture-handler';
import InputField from '../../components/InputField';
import PrimaryButton from '../../components/PrimaryButton';
import styles from './style';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { AuthStackParams } from '../../navigation/types';
import en from '../../translations/en';

const RestorePasswordEmailScreen = () => {
  const navigation = useNavigation<NavigationProp<AuthStackParams>>();
  return (
    <Layout>
      <Header back />
      <View style={styles.mainContainer}>
        <View style={styles.detailsContainer}>
          <Text style={styles.restore}>{en.restorePassword.title}</Text>
          <Text style={styles.enter}>{en.emailVerification.enterEmail}</Text>
        </View>
        <View style={styles.container}>
          <InputField placeHolder={en.auth.email} />
          <PrimaryButton
            title={en.common.send}
            onPress={() => navigation.navigate(Route.ConfigurationLink)}
          />
        </View>
      </View>
    </Layout>
  );
};

export default RestorePasswordEmailScreen;
