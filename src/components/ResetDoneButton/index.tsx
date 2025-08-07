import { View, TouchableOpacity } from 'react-native';
import React from 'react';
import { Text } from 'react-native';
import styles from './style';
import { useNavigation } from '@react-navigation/native';

const ResetDoneButton = () => {
  const navigation = useNavigation<any>();
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.resetButton}>
        <Text style={styles.resetText}>Reset</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.doneButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.doneText}>Done</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ResetDoneButton;
