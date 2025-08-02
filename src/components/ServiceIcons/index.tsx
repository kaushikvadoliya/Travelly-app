import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import styles from './style'
import { faEarth, faGift, faHotel, faPlane } from '@fortawesome/free-solid-svg-icons'
import { IconProp } from '@fortawesome/fontawesome-svg-core'

const ServiceIcons = () => {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <TouchableOpacity style={styles.icon}>
            <FontAwesomeIcon icon={faEarth as IconProp} size={25} color='white'/>
        </TouchableOpacity>
        <Text style={styles.text}>Trips</Text>
      </View>
      <View style={styles.iconContainer}>
        <TouchableOpacity style={styles.icon}>
            <FontAwesomeIcon icon={faHotel as IconProp} size={25} color='white'/>
        </TouchableOpacity>
        <Text style={styles.text}>Hotel</Text>
      </View>
      <View style={styles.iconContainer}>
        <TouchableOpacity style={styles.icon}>
            <FontAwesomeIcon icon={faPlane as IconProp} size={25} color='white'/>
        </TouchableOpacity>
        <Text style={styles.text}>Transport</Text>
      </View>
      <View style={styles.iconContainer}>
        <TouchableOpacity style={styles.icon}>
            <FontAwesomeIcon icon={faGift as IconProp} size={25} color='white'/>
        </TouchableOpacity>
        <Text style={styles.text}>Events</Text>
      </View>
    </View>
  )
}

export default ServiceIcons