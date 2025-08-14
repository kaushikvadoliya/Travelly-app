import { View, Text, TextInput, TextInputProps } from 'react-native';
import React from 'react';
import styles from './style';

type FieldProps = {
  fieldName?: string;
  inputValue?: string;
  value: string | number;
} & TextInputProps;

const LargeInputField = ({ fieldName, value, ...rest }: FieldProps) => {
  return (
    <View style={styles.container}>
      {value.length > 0 && <Text style={styles.fieldName}>{fieldName}</Text>}
      <TextInput style={styles.inputText} value={value.toString()} {...rest} />
    </View>
  );
};

export default LargeInputField;
