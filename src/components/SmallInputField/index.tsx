import { View, Text, TextInput, TextInputProps } from 'react-native';
import React from 'react';
import styles from './style';

type FieldProps = {
  fieldName?: string;
  value?: string;
} & TextInputProps;

const SmallInputField = ({ fieldName, value, ...rest }: FieldProps) => {
  return (
    <View style={styles.container}>
      {value && <Text style={styles.fieldName}>{fieldName}</Text>}
      <TextInput style={styles.inputText} value={value} {...rest} />
    </View>
  );
};

export default SmallInputField;
