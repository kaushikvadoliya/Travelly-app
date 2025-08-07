import React from 'react';
import { View } from 'react-native';
import { Text } from 'react-native-gesture-handler';
import InputField from '../../components/InputField';
import PrimaryButton from '../../components/PrimaryButton';
import styles from './style';
import { useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';
import Layout from '../../components/Layout';
import Header from '../../components/Header';

const RestorePasswordEmailScreen = () => {
  const navigation = useNavigation<any>();
  return (
    <Layout>
      <Header back />
      <View style={styles.detailsContainer}>
        <Text style={styles.text1}>Restore password</Text>
        <Text style={styles.text2}>Enter the Email to get link</Text>
      </View>
      <View style={styles.secondContainer}>
        <InputField placeHolder="Email" />
        <PrimaryButton
          title="send"
          onPress={() => navigation.navigate(Route.ConfigurationLink)}
        />
      </View>
    </Layout>
  );
};

export default RestorePasswordEmailScreen;
