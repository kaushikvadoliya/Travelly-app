import { View } from 'react-native';
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { color } from '../../utils/color';
import { StyleSheet } from 'react-native';

const Stars = () => {
  return (
    <View style={styles.container}>
      {[...Array(5)].map((_, index) => (
        <FontAwesomeIcon
          key={index}
          icon={faStar as IconProp}
          color={color.primary}
          size={15}
        />
      ))}
    </View>
  );
};

export default Stars;

const styles = StyleSheet.create({
  container: { flexDirection: 'row', gap: 3 },
});
