import { View, Text, TextInput } from 'react-native';
import React from 'react';
import styles from './style';

type FieldProps = {
  fieldName?: string;
  inputValue?: string;
};

const LargeInputField = ({ fieldName, inputValue }: FieldProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.fieldName}>{fieldName}</Text>
      <TextInput style={styles.inputText} value={inputValue} />
    </View>
  );
};

export default LargeInputField;
