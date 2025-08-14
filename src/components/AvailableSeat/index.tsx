import { Platform, StyleSheet, View } from 'react-native';
import React from 'react';
import { color } from '../../utils/color';

const AvailableSeat = () => {
  return <View style={styles.square} />;
};

export default AvailableSeat;

const styles = StyleSheet.create({
  square: {
    height: Platform.OS === 'ios' ? 50 : 60,
    width: Platform.OS === 'ios' ? 50 : 60,
    borderRadius: 10,
    backgroundColor: color.lightGreen,
  },
});
