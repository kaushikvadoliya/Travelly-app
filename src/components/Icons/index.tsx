import { View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import styles from './style'
import { Icon } from '../../utils/Icons'

const Icons = () => {
  return (
    <View style={styles.container}>
        <TouchableOpacity style={styles.logoContainer}>
             <Image style={styles.logo} source={Icon.facebook}/>
        </TouchableOpacity>
        <TouchableOpacity style={styles.logoContainer} >
             <Image style={styles.logo} source={Icon.google}/>
        </TouchableOpacity>
        <TouchableOpacity style={styles.logoContainer}>
             <Image style={styles.logo} source={Icon.apple}/>
        </TouchableOpacity>
    </View>
  )
}

export default Icons