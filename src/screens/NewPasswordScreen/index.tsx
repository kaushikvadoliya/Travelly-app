import { View, Text } from 'react-native';
import React from 'react';
import InputField from '../../components/InputField';
import PrimaryButton from '../../components/PrimaryButton';
import { useNavigation } from '@react-navigation/native';
import styles from './style';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';
import Header from '../../components/Header';

const NewPasswordScreen = () => {
  const navigation = useNavigation<any>();
  return (
    <Layout>
      <Header back />
      <View style={styles.detailsContainer}>
        <Text style={styles.text1}>Enter a new password</Text>
        <Text style={styles.text2}>We have send to code to your phone</Text>
      </View>
      <View style={styles.inputContainer}>
        <InputField placeHolder="New password" />
        <InputField placeHolder="Confirm new password" />
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="Save"
          onPress={() => navigation.navigate(Route.AppStack)}
        />
      </View>
    </Layout>
  );
};

export default NewPasswordScreen;
