import { Text, TouchableOpacity } from 'react-native'
import React from 'react'
import styles from './style'

type ForgotProps = {
    onPress : () => void
}

const ForgotPassword = ({onPress} :ForgotProps) => {
  return (
    <TouchableOpacity onPress={onPress}>
        <Text style={styles.text}>Forgot Password?</Text>
    </TouchableOpacity>
  )
}

export default ForgotPassword