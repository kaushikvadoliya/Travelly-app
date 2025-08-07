import { View } from 'react-native';
import React from 'react';
import { Text } from 'react-native';
import InputField from '../../components/InputField';
import PrimaryButton from '../../components/PrimaryButton';
import { useNavigation } from '@react-navigation/native';
import styles from './style';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';
import Header from '../../components/Header';

const EnterEmailScreen = () => {
  const navigation = useNavigation<any>();
  return (
    <Layout>
      <Header slide={2} back pagination />
      <View style={styles.detailsContainer}>
        <Text style={styles.text1}>Enter the email address</Text>
        <Text style={styles.text2}>
          This is required for identity verificatiion
        </Text>
      </View>
      <View style={styles.secondContainer}>
        <InputField placeHolder="Email" />
        <PrimaryButton
          title="send"
          onPress={() => navigation.navigate(Route.SignupConfiguration)}
        />
      </View>
    </Layout>
  );
};

export default EnterEmailScreen;
