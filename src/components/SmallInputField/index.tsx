import { View, Text, TextInput } from 'react-native';
import React from 'react';
import styles from './style';

type FieldProps = {
  firstField?: string;
  firstInput?: string;
  secondField?: string;
  secondnput?: string;
};

const SmallInputField = ({
  firstField,
  firstInput,
  secondField,
  secondnput,
}: FieldProps) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.container}>
        <Text style={styles.fieldName}>{firstField}</Text>
        <TextInput style={styles.inputText} value={firstInput} />
      </View>
      <View style={styles.container}>
        <Text style={styles.fieldName}>{secondField}</Text>
        <TextInput style={styles.inputText} value={secondnput} />
      </View>
    </View>
  );
};

export default SmallInputField;
