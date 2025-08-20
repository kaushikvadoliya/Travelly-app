import { View, TextInput, TouchableOpacity } from 'react-native';
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import styles from './style';
import { TextInputProps } from 'react-native';

type SearchProp = {
  onPress?: () => void;
  value: string;
} & TextInputProps;

const SearchField = ({ value, onPress, ...rest }: SearchProp) => {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Search"
        placeholderTextColor={'#929292'}
        value={value}
        {...rest}
      />
      <TouchableOpacity style={styles.iconContainer} onPress={onPress}>
        <FontAwesomeIcon icon={faSearch as IconProp} size={23} color="white" />
      </TouchableOpacity>
    </View>
  );
};

export default SearchField;
