import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import styles from './style'

type SignupProps= {
    onPress : () => void
}

const SignupButton = ({onPress}:SignupProps) => {
  return (
    <View style={styles.container}>
        <Text style={styles.newText}>New?</Text>
        <TouchableOpacity onPress={onPress}>
            <Text style={styles.signupButton}>Sign Up</Text>
        </TouchableOpacity>
    </View>
  )
}

export default SignupButton