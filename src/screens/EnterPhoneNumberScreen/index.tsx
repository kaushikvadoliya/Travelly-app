import React from 'react';
import styles from './style';
import { useNavigation } from '@react-navigation/native';
import { Text } from 'react-native-gesture-handler';
import InputField from '../../components/InputField';
import PrimaryButton from '../../components/PrimaryButton';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';
import { View } from 'react-native';
import Header from '../../components/Header';

const EnterPhoneNumberScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <Layout>
      <Header slide={2} back pagination />
      <View style={styles.detailsContainer}>
        <Text style={styles.text1}>Enter the phone number</Text>
        <Text style={styles.text2}>
          This is required for identity verificatiion
        </Text>
      </View>
      <View style={styles.secondContainer}>
        <InputField placeHolder="Enter the number" />
        <PrimaryButton
          title="send"
          onPress={() => navigation.navigate(Route.SignupSMS)}
        />
      </View>
    </Layout>
  );
};

export default EnterPhoneNumberScreen;
