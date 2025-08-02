import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import BackButton from '../../components/BackButtonImage';
import { Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Pagination from '../../components/Pagination';
import styles from './style';
import PrimaryIcon from '../../components/PrimaryIcon';
import Orline from '../../components/Orline';
import Icons from '../../components/Icons';
import { Icon } from '../../utils/Icons';
import { Route } from '../../navigation/Route';
import { ScrollView } from 'react-native-gesture-handler';

const SignupScreen = () => {
  const navigation = useNavigation<any>();
  const backWelcomePage = () => {
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <SafeAreaView>
        <View style={styles.paginationContainer}>
          <Pagination slide={1} />
        </View>
        <TouchableOpacity style={styles.backButton} onPress={backWelcomePage}>
          <BackButton />
        </TouchableOpacity>

        <View style={styles.secondContainer}>
          <Text style={styles.text}>Choose the sign up method</Text>

          <View style={styles.buttonContainer}>
            <PrimaryIcon
              icon={Icon.phone}
              onPress={() => navigation.navigate(Route.SignupPhone1)}
            />
            <PrimaryIcon
              icon={Icon.email}
              onPress={() => navigation.navigate(Route.SignupEmail1)}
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
          <Text style={styles.text1}>Have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate(Route.Login)}>
            <Text style={styles.text2}>Sign in</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ScrollView>
  );
};

export default SignupScreen;
