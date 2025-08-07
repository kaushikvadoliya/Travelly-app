import { View, Text } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import styles from './style';
import InputField from '../../components/InputField';
import PrimaryButton from '../../components/PrimaryButton';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';
import Header from '../../components/Header';

const RestorePasswordPhoneScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <Layout>
      <Header back />
      <View style={styles.detailsContainer}>
        <Text style={styles.text1}>Restore Password</Text>
        <Text style={styles.text2}>Enter the phone numberto get SMS code</Text>
      </View>
      <View style={styles.secondContainer}>
        <InputField placeHolder="Enter the number" />
        <PrimaryButton
          title="send"
          onPress={() => navigation.navigate(Route.Smscode)}
        />
      </View>
    </Layout>
  );
};

export default RestorePasswordPhoneScreen;
