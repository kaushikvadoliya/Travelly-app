import { Image, } from 'react-native'
import React, { useEffect } from 'react'
import styles from './style'
import { useNavigation } from '@react-navigation/native'
// import { Route } from '../../navigation/Route'

const SplashScreen = () => {
    const navigatin = useNavigation<any>();

    useEffect(() => {
        setTimeout(() => {
            navigatin.navigate('AuthStack')
        }, 2000)
    })

    return (

        <Image
            style={styles.conatiner}
            source={{
                uri: 'https://s3.envato.com/files/249682378/02_03_Splash_Screen_3.jpg'
            }} />
    )
}

export default SplashScreen