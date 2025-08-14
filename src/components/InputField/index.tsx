import { TextInput } from 'react-native';
import React from 'react';
import styles from './style';
import { color } from '../../utils/color';

type PlaceholderProps = {
  placeHolder: string;
};

const InputField = ({ placeHolder }: PlaceholderProps) => {
  return (
    <TextInput
      style={styles.input}
      placeholder={placeHolder}
      placeholderTextColor={color.lightGrey}
    />
  );
};

export default InputField;
