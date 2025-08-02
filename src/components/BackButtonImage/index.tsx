import { Image } from 'react-native'
import React from 'react'
import styles from './style'
import { Icon } from '../../utils/Icons'

const BackButton = () => {
    return (
        <Image style={styles.back} source={Icon.leftarrow} />
    )
}

export default BackButton