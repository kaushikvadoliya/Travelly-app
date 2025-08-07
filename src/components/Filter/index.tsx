import { View, Text, TouchableOpacity, StyleProp, ViewStyle } from 'react-native';
import React from 'react';
import styles from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { faSlidersH } from '@fortawesome/free-solid-svg-icons';

type FilterProps = {
  text: string;
  onPress ?: () => void
  style ?: StyleProp<ViewStyle>
};

const Filter = ({ text , onPress ,style}: FilterProps) => {
  return (
    <View style={[styles.container,style]}>
      <Text style={styles.text}>{text}</Text>
      <TouchableOpacity style={styles.icon} onPress={onPress}>
        <FontAwesomeIcon icon={faSlidersH as IconProp} size={22} color="white" />
      </TouchableOpacity>
    </View>
  );
};

export default Filter;
