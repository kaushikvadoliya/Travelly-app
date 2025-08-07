import { Text, TouchableOpacity } from 'react-native';
import React from 'react';
import styles from './style';

type ButtonProps = {
  title: string;
  onPress?: () => void;
};

const PrimaryButton = ({ title, onPress }: ButtonProps) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

export default PrimaryButton;
