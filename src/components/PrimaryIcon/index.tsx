import {Image, TouchableOpacity } from 'react-native'
import React from 'react'
import styles from './style'

type IconProps = {
  icon:string,
  onPress ?: () => void
}

const PrimaryIcon = ({icon,onPress}:IconProps) => {
  return (
    <TouchableOpacity style={styles.buttonContainer} onPress={onPress}>
        <Image style={styles.button} source={icon}/>
    </TouchableOpacity>
  )
}

export default PrimaryIcon