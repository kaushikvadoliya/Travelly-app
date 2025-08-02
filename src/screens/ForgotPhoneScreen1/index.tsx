import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { ScrollView } from 'react-native-gesture-handler'
import { useNavigation } from '@react-navigation/native'
import styles from './style'
import { SafeAreaView } from 'react-native-safe-area-context'
import BackButton from '../../components/BackButtonImage'
import InputField from '../../components/InputField'
import PrimaryButton from '../../components/PrimaryButton'
import { Route } from '../../navigation/Route'

const ForgotPhoneScreen1 = () => {
const navigation = useNavigation<any>();

const backScreen = () => {
  navigation.goBack();
}
  return (
    <ScrollView style={styles.container}>
    <SafeAreaView>
      <TouchableOpacity style={styles.backButton} onPress={backScreen}>
        <BackButton/>
      </TouchableOpacity>
      <View style={styles.detailsContainer}>
        <Text style={styles.text1}>Restore Password</Text>
        <Text style={styles.text2}>Enter the phone numberto get SMS code</Text>
      </View>
      <View style={styles.secondContainer}>
        <InputField placeHolder='Enter the number'/>
        <PrimaryButton title='send' onPress={() => navigation.navigate(Route.ForgotPhonePage2)}/>
      </View>
    </SafeAreaView>
    </ScrollView>
  )
}

export default ForgotPhoneScreen1