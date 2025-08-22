import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import styles from './style';
import PrimaryButton from '../../components/PrimaryButton';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { AuthStackParams } from '../../navigation/types';
import en from '../../translations/en';

const ConfigurationScreen = () => {
  const navigation = useNavigation<NavigationProp<AuthStackParams>>();
  return (
    <Layout>
      <Header back />
      <View style={styles.mianContainer}>
        <View style={styles.detailsContainer}>
          <Text style={styles.check}>{en.emailVerification.checkEmail}</Text>
          <Text style={styles.weHave}>{en.emailVerification.linkNote}</Text>
        </View>

        <PrimaryButton
          title={en.common.openEmail}
          onPress={() => navigation.navigate(Route.NewPassword)}
        />

        <View style={styles.container}>
          <Text style={styles.didnot}>{en.emailVerification.noLink}</Text>
          <TouchableOpacity>
            <Text style={styles.resend}>{en.common.resend}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Layout>
  );
};

export default ConfigurationScreen;
