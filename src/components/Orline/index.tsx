import { View, Text } from 'react-native';
import React from 'react';
import styles from './style';
import en from '../../translations/en';

const Orline = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.line} />
      <Text style={styles.text}>{en.common.or}</Text>
      <Text style={styles.line} />
    </View>
  );
};

export default Orline;
