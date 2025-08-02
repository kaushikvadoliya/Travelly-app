import { KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Pagination from "../../components/Pagination";
import BackButton from "../../components/BackButtonImage";
import { Text } from "react-native-gesture-handler";
import InputField from "../../components/InputField";
import PrimaryButton from "../../components/PrimaryButton";
import TermsConditions from "../../components/Terms&Conditions";
import { useNavigation } from "@react-navigation/native";
import styles from "./style";
import { Route } from "../../navigation/Route";

const SignupEmailScreen3 = () => {
  const navigation = useNavigation<any>();

  const backScreen = () => {
    navigation.goBack();
  }

  return (
    <KeyboardAvoidingView
      // eslint-disable-next-line react-native/no-inline-styles
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={styles.container}>
        <SafeAreaView >
          <View style={styles.paginationContainer}>
            <Pagination slide={4} />
          </View>
          <TouchableOpacity style={styles.backButton} onPress={backScreen}>
            <BackButton />
          </TouchableOpacity>
          <View style={styles.detailsContainer}>
            <Text style={styles.text1}>Greate to meet You!</Text>
            <Text style={styles.text2}>Sign up and let's get started</Text>
          </View>
          <View style={styles.inputFields}>
            <View style={styles.secondContainer}>
              <InputField placeHolder='First Name' />
              <InputField placeHolder='Last Name' />
            </View>
            <View style={styles.secondContainer}>
              <InputField placeHolder='Password' />
              <InputField placeHolder='Confirm Password' />
            </View>
          </View>
          <View style={styles.buttonContainer}>
            <PrimaryButton title='Sign Up' onPress={() => navigation.navigate(Route.AppStack)}/>
          </View>
          <View style={styles.termsConditionsContainer}>
            <TermsConditions />
          </View>
        </SafeAreaView>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

export default SignupEmailScreen3