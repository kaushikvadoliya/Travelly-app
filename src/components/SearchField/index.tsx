import { View, TextInput } from 'react-native'
import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faSearch } from '@fortawesome/free-solid-svg-icons'
import { IconProp } from '@fortawesome/fontawesome-svg-core'
import styles from './style'

const SearchField = () => {
  return (
    <View style={styles.container}>
        <TextInput style={styles.input} placeholder='Search' placeholderTextColor={'#929292'}/>
        <View style={styles.iconContainer}>
            <FontAwesomeIcon icon={faSearch as IconProp} size={23} color='white'/>
        </View>
    </View>
  )
}

export default SearchField