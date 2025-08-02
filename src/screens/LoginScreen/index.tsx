import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import PrimaryIcon from '../../components/PrimaryIcon';
import Orline from '../../components/Orline';
import Icons from '../../components/Icons';
import { useNavigation } from '@react-navigation/native';
import styles from './style';
import { Icon } from '../../utils/Icons';
import BackButton from '../../components/BackButtonImage';
import { Route } from '../../navigation/Route';

const LoginScreen = () => {
  const navigation = useNavigation<any>();

  const backWelcomePage = () => {
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <SafeAreaView>
        <TouchableOpacity style={styles.backButton} onPress={backWelcomePage}>
          <BackButton />
        </TouchableOpacity>

        <View style={styles.secondContainer}>
          <Text style={styles.text}>Choose the Login method</Text>

          <View style={styles.buttonContainer}>
            <PrimaryIcon
              icon={Icon.phone}
              onPress={() => navigation.navigate(Route.LoginPhone)}
            />
            <PrimaryIcon
              icon={Icon.email}
              onPress={() => navigation.navigate(Route.LoginEmail)}
            />
          </View>
        </View>
        <View style={styles.orline}>
          <Orline />
        </View>
        <View style={styles.logoContainer}>
          <Icons />
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.text1}>Haven't account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate(Route.Signup)}>
            <Text style={styles.text2}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ScrollView>
  );
};

export default LoginScreen;
