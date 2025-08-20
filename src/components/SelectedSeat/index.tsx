import { Platform, Pressable, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import { color } from '../../utils/color';

const AvailableSeat = () => {
  const [select, setSelect] = useState(false);
  return (
    <Pressable
      style={!select ? styles.squareselect : styles.squarenotSelect}
      onPress={() => setSelect(!select)}
    />
  );
};

export default AvailableSeat;

const styles = StyleSheet.create({
  squareselect: {
    height: Platform.OS === 'ios' ? 50 : 60,
    width: Platform.OS === 'ios' ? 50 : 60,
    borderRadius: 10,
    backgroundColor: color.primary,
  },
  squarenotSelect: {
    height: Platform.OS === 'ios' ? 50 : 60,
    width: Platform.OS === 'ios' ? 50 : 60,
    borderRadius: 10,
    backgroundColor: color.lightGreen,
  },
});
