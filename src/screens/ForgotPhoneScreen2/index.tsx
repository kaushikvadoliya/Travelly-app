import { View, Text, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Otp from '../../components/Otp/Otp'
import PrimaryButton from '../../components/PrimaryButton'
import { useNavigation } from '@react-navigation/native'
import styles from './style'
import BackButton from '../../components/BackButtonImage'
import { Route } from '../../navigation/Route'

const ForgotPhoneScreen2 = () => {
  const navigation = useNavigation<any>();

  const backScreen = () => {
    navigation.goBack()
  }

  return (
    <ScrollView style={styles.container}>
    <SafeAreaView>
      <TouchableOpacity style={styles.backButton} onPress={backScreen}>
        <BackButton />
      </TouchableOpacity>
      <View style={styles.detailsContainer}>
        <Text style={styles.text1}>Enter the SMS code</Text>
        <Text style={styles.text2}>We have send to code to your phone</Text>
      </View>
      <View style={styles.otpInput}>
        <Otp />
      </View>
      <View style={styles.secondContainer}>
        <Text style={styles.otpText1}>Didn't receive an SMS code</Text>
        <TouchableOpacity>
          <Text style={styles.otpText2}>Resend</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton title='send' onPress={() => navigation.navigate(Route.ForgotPhonePage3)} />
      </View>
    </SafeAreaView>
    </ScrollView>
  )
}

export default ForgotPhoneScreen2