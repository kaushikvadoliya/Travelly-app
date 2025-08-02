import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import styles from './style'
import { ScrollView } from 'react-native-gesture-handler'
import BackButton from '../../components/BackButtonImage'
import PrimaryButton from '../../components/PrimaryButton'
import { useNavigation } from '@react-navigation/native'
import { Route } from '../../navigation/Route'

const ForgotEmailScreen2 = () => {
const navigation = useNavigation<any>();

const backScreen = () => {
  navigation.goBack();
}

  return (
    <ScrollView>
      <SafeAreaView>
      <TouchableOpacity style={styles.backButton} onPress={backScreen}>
        <BackButton/>
      </TouchableOpacity>
      <View style={styles.detailsContainer}>
        <View style={styles.headerContainer}>
          <Text style={styles.text1}>Check your email for a</Text>
         <Text style={styles.text1}>configuration link</Text>
        </View>
        <Text style={styles.text2}>We have send the link to your email</Text>
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton title='Open email' onPress={() => navigation.navigate(Route.ForgotEmailPage3)}/>
      </View>
      <View style={styles.secondContainer}>
         <Text style={styles.otpText1}>Didn't receive an configurtion link</Text>
         <TouchableOpacity>
            <Text style={styles.otpText2}>Resend</Text>
         </TouchableOpacity>
      </View>
      </SafeAreaView>
    </ScrollView>
  )
}

export default ForgotEmailScreen2