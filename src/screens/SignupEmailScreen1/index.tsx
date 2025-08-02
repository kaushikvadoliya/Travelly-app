import { TouchableOpacity, View } from 'react-native'
import React from 'react'
import { ScrollView, Text } from 'react-native-gesture-handler'
import Pagination from '../../components/Pagination'
import BackButton from '../../components/BackButtonImage'
import InputField from '../../components/InputField'
import PrimaryButton from '../../components/PrimaryButton'
import { useNavigation } from '@react-navigation/native'
import styles from './style'
import { Route } from '../../navigation/Route'
import { SafeAreaView } from 'react-native-safe-area-context'

const SignupEmailScreen1 = () => {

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
        <Text style={styles.text1}>Enter the email address</Text>
        <Text style={styles.text2}>This is required for identity verificatiion</Text>
      </View>
      <View style={styles.secondContainer}>
        <InputField placeHolder='Email'/>
        <PrimaryButton title='send' onPress={() => navigation.navigate(Route.SignupEmail2)}/>
      </View>
    </SafeAreaView>
    </ScrollView>
  )
}

export default SignupEmailScreen1