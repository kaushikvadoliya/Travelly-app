import { View, Text, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import BackButton from '../../components/BackButtonImage'
import InputField from '../../components/InputField'
import PrimaryButton from '../../components/PrimaryButton'
import { useNavigation } from '@react-navigation/native'
import styles from './style'
import { Route } from '../../navigation/Route'

const ForgotEmailScreen3 = () => {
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
        <Text style={styles.text1}>Enter a new password</Text>
        <Text style={styles.text2}>We have send to code to your phone</Text>
      </View>
      <View style={styles.inputContainer}>
        <InputField placeHolder='New password'/>
        <InputField placeHolder='Confirm new password'/>
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton title='Save' onPress={() => navigation.navigate(Route.AppStack)}/>
      </View>
    </SafeAreaView>
    </ScrollView>
  )
}

export default ForgotEmailScreen3