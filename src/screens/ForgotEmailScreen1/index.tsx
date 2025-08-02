import React from 'react'
import { TouchableOpacity, View } from 'react-native'
import { ScrollView, Text } from 'react-native-gesture-handler'
import { SafeAreaView } from 'react-native-safe-area-context'
import BackButton from '../../components/BackButtonImage'
import InputField from '../../components/InputField'
import PrimaryButton from '../../components/PrimaryButton'
import styles from './style'
import { useNavigation } from '@react-navigation/native'
import { Route } from '../../navigation/Route'

const ForgotEmailScreen1 = () => {
  const navigation = useNavigation<any>();
  const backScreen = () => {
    navigation.goBack();
  }
  return (
     <ScrollView style={styles.container}>
    <SafeAreaView >
      <TouchableOpacity style={styles.backButton} onPress={backScreen}>
        <BackButton/>
      </TouchableOpacity>
      <View style={styles.detailsContainer}>
        <Text style={styles.text1}>Restore password</Text>
        <Text style={styles.text2}>Enter the Email to get link</Text>
      </View>
      <View style={styles.secondContainer}>
        <InputField placeHolder='Email'/>
        <PrimaryButton title='send' onPress={() => navigation.navigate(Route.ForgotEmailPage2)}/>
      </View>
    </SafeAreaView>
    </ScrollView>
  )
}

export default ForgotEmailScreen1