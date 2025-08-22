import React from 'react';
import styles from './style';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { Text } from 'react-native-gesture-handler';
import InputField from '../../components/InputField';
import PrimaryButton from '../../components/PrimaryButton';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';
import { View } from 'react-native';
import Header from '../../components/Header';
import { AuthStackParams } from '../../navigation/types';
import en from '../../translations/en';

const EnterPhoneNumberScreen = () => {
  const navigation = useNavigation<NavigationProp<AuthStackParams>>();

  return (
    <Layout notScrolled>
      <Header slide={2} back pagination />
      <View style={styles.mainContainer}>
        <View style={styles.detailsContainer}>
          <Text style={styles.enter}>{en.phoneVerification.enterPhone}</Text>
          <Text style={styles.identityVerification}>
            {en.phoneVerification.phoneNote}
          </Text>
        </View>
        <View style={styles.phoneButtonContainer}>
          <InputField placeHolder={en.auth.phone} />
          <PrimaryButton
            title={en.common.send}
            onPress={() => navigation.navigate(Route.SignupSMS)}
          />
        </View>
      </View>
    </Layout>
  );
};

export default EnterPhoneNumberScreen;
