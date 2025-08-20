import { View, TouchableOpacity } from 'react-native';
import React from 'react';
import styles from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { color } from '../../utils/color';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import {
  faApple,
  faFacebookF,
  faGoogle,
} from '@fortawesome/free-brands-svg-icons';

const Icons = () => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.logoContainer}>
        <FontAwesomeIcon
          icon={faFacebookF as IconProp}
          size={32}
          color={color.primary}
        />
      </TouchableOpacity>
      <TouchableOpacity style={styles.logoContainer}>
        <FontAwesomeIcon
          icon={faGoogle as IconProp}
          size={32}
          color={color.primary}
        />
      </TouchableOpacity>
      <TouchableOpacity style={styles.logoContainer}>
        <FontAwesomeIcon
          icon={faApple as IconProp}
          size={40}
          color={color.primary}
        />
      </TouchableOpacity>
    </View>
  );
};

export default Icons;
