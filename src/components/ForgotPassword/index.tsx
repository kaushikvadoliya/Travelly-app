import { Text, TouchableOpacity } from 'react-native';
import React from 'react';
import styles from './style';
import en from '../../translations/en';

type ForgotProps = {
  onPress: () => void;
};

const ForgotPassword = ({ onPress }: ForgotProps) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <Text style={styles.text}>{en.common.ForgotPassword}</Text>
    </TouchableOpacity>
  );
};

export default ForgotPassword;
