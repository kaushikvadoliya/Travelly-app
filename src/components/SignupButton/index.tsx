import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import styles from './style';
import en from '../../translations/en';

type SignupProps = {
  onPress: () => void;
};

const SignupButton = ({ onPress }: SignupProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.newText}>{en.common.new}?</Text>
      <TouchableOpacity onPress={onPress}>
        <Text style={styles.signupButton}>{en.auth.signUp}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SignupButton;
