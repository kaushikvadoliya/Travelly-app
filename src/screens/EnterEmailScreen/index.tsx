import { View, Text } from 'react-native';
import React from 'react';
import InputField from '../../components/InputField';
import PrimaryButton from '../../components/PrimaryButton';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import styles from './style';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { AuthStackParams } from '../../navigation/types';
import en from '../../translations/en';

const EnterEmailScreen = () => {
  const navigation = useNavigation<NavigationProp<AuthStackParams>>();

  return (
    <Layout>
      <Header slide={2} back pagination />
      <View style={styles.mainContainer}>
        <View style={styles.detailsContainer}>
          <Text style={styles.enterEmail}>
            {en.emailVerification.enterEmail}
          </Text>
          <Text style={styles.identify}>{en.emailVerification.emailNote}</Text>
        </View>
        <View style={styles.container}>
          <InputField placeHolder={en.auth.email} />
          <PrimaryButton
            title={en.common.send}
            onPress={() => navigation.navigate(Route.SignupConfiguration)}
          />
        </View>
      </View>
    </Layout>
  );
};

export default EnterEmailScreen;
