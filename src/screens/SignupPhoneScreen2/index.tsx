import { View, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import Pagination from '../../components/Pagination'
import styles from './style'
import BackButton from '../../components/BackButtonImage'
import { Text } from 'react-native-gesture-handler'
import { useNavigation } from '@react-navigation/native'
import Otp from '../../components/Otp/Otp'
import PrimaryButton from '../../components/PrimaryButton'
import { Route } from '../../navigation/Route'
import { SafeAreaView } from 'react-native-safe-area-context'

const SignupPhoneScreen2  = () => {
  const navigation = useNavigation<any>();

  const backScreen = () => {
    navigation.goBack();
  }

  return (
    <ScrollView style={styles.container}>
    <SafeAreaView>
       <View style={styles.paginationContainer}>
        <Pagination slide={3}/>
      </View>
      <TouchableOpacity style={styles.backButton} onPress={backScreen}>
        <BackButton/>
      </TouchableOpacity>
      <View style={styles.detailsContainer}>
        <Text style={styles.text1}>Enter the SMS code</Text>
        <Text style={styles.text2}>We have send to code to your phone</Text>
      </View>
      <View style={styles.otpInput}>
       <Otp/>
      </View>
      <View style={styles.secondContainer}>
         <Text style={styles.otpText1}>Didn't receive an SMS code</Text>
         <TouchableOpacity>
            <Text style={styles.otpText2}>Resend</Text>
         </TouchableOpacity>
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton title='send' onPress={() => navigation.navigate(Route.SignupPhone3)}/>
      </View>
    </SafeAreaView>
    </ScrollView>
  )
}


export default SignupPhoneScreen2