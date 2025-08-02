import { Image, View, } from 'react-native'
import React from 'react'
import PrimaryButton from '../../components/PrimaryButton'
import styles from './style'
import SecondaryButton from '../../components/SecondaryButton'
import { useNavigation } from '@react-navigation/native'
import { Icon } from '../../utils/Icons'
import { ScrollView } from 'react-native-gesture-handler'
import { Route } from '../../navigation/Route'
import { SafeAreaView } from 'react-native-safe-area-context'

const WelcomePage = () => {

const navigation = useNavigation<any>();

const signup = () => {
    navigation.navigate(Route.Signup,{login:false})
    
}

const login = () => {
    navigation.navigate(Route.Login,{login:true});
}

    return (
       
        <ScrollView >
            <SafeAreaView style={styles.container}>
            <Image style={styles.logo} source={Icon.logo}/>
            <View style={styles.buttonContainer}>
                <PrimaryButton title='Sign Up' onPress={signup}/>
                <SecondaryButton title='Login' onPress={login}/>
            </View>
            </SafeAreaView>
        </ScrollView>
        
    )
}

export default WelcomePage