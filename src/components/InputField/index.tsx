import { TextInput } from 'react-native'
import React from 'react'
import styles from './style'

type PlaceholderProps = {
    placeHolder : string
}

const InputField = ({placeHolder}:PlaceholderProps) => {
  return (
    <TextInput style={styles.input} placeholder={placeHolder} placeholderTextColor={'#727272'}/>
  )
}

export default InputField