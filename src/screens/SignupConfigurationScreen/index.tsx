import { View, TouchableOpacity } from 'react-native';
import React from 'react';
import { Text } from 'react-native-gesture-handler';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import styles from './style';
import PrimaryButton from '../../components/PrimaryButton';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { AuthStackParams } from '../../navigation/types';
import en from '../../translations/en';

const SignupConfigurationScreen = () => {
  const navigation = useNavigation<NavigationProp<AuthStackParams>>();
  return (
    <Layout>
      <Header back pagination slide={3} />
      <View style={styles.mainContainer}>
        <View style={styles.detailsContainer}>
          <Text style={styles.check}>{en.emailVerification.checkEmail}</Text>
          <Text style={styles.weHave}>{en.emailVerification.linkNote}</Text>
        </View>

        <PrimaryButton
          title={en.common.openEmail}
          onPress={() => navigation.navigate(Route.SignupUserDetails)}
        />
        <View style={styles.container}>
          <Text style={styles.linkText1}>{en.emailVerification.noLink}</Text>
          <TouchableOpacity>
            <Text style={styles.resend}>{en.common.resend}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Layout>
  );
};

export default SignupConfigurationScreen;
