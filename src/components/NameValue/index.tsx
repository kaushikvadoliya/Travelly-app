import { View, Text } from 'react-native';
import React from 'react';
import styles from './style';

type TextProps = {
  name: string;
  value: string;
};

const NameValue = ({ name, value }: TextProps) => {
  return (
    <View>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
};

export default NameValue;
