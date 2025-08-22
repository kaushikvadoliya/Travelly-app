import { View, Text } from 'react-native';
import React from 'react';
import InputField from '../../components/InputField';
import PrimaryButton from '../../components/PrimaryButton';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import styles from './style';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { MainStackParams } from '../../navigation/types';
import { Route } from '../../navigation/Route';
import en from '../../translations/en';

const NewPasswordScreen = () => {
  const navigation = useNavigation<NavigationProp<MainStackParams>>();
  return (
    <Layout>
      <Header back />
      <View style={styles.mainContainer}>
        <View style={styles.detailsContainer}>
          <Text style={styles.enter}>
            {en.restorePassword.enterNewPassword}
          </Text>
          <Text style={styles.weHave}>{en.restorePassword.note}</Text>
        </View>
        <View style={styles.inputContainer}>
          <InputField placeHolder={en.restorePassword.newPassword} />
          <InputField placeHolder={en.restorePassword.confirmNewPassword} />
        </View>
        <View style={styles.buttonContainer}>
          <PrimaryButton
            title={en.restorePassword.button}
            onPress={() => navigation.navigate(Route.AppStack)}
          />
        </View>
      </View>
    </Layout>
  );
};

export default NewPasswordScreen;
