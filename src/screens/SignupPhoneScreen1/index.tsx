import { ScrollView, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Pagination from '../../components/Pagination'
import styles from './style'
import BackButton from '../../components/BackButtonImage'
import { useNavigation } from '@react-navigation/native'
import { Text } from 'react-native-gesture-handler'
import InputField from '../../components/InputField'
import PrimaryButton from '../../components/PrimaryButton'
import { Route } from '../../navigation/Route'
import { SafeAreaView } from 'react-native-safe-area-context'

const  SignupPhoneScreen1 = () => {
const navigation = useNavigation<any>();
  const backScreen = () => {
    navigation.goBack()
  }

  return (
    <ScrollView style={styles.container}>
    <SafeAreaView >
      <View style={styles.paginationContainer}>
        <Pagination slide={2}/>
      </View>
      <TouchableOpacity style={styles.backButton} onPress={backScreen}>
        <BackButton/>
      </TouchableOpacity>
      <View style={styles.detailsContainer}>
        <Text style={styles.text1}>Enter the phone number</Text>
        <Text style={styles.text2}>This is required for identity verificatiion</Text>
      </View>
      <View style={styles.secondContainer}>
        <InputField placeHolder='Enter the number'/>
        <PrimaryButton title='send' onPress={() => navigation.navigate(Route.SignupPhone2)}/>
      </View>
    </SafeAreaView>
    </ScrollView>
  )
}

export default SignupPhoneScreen1 