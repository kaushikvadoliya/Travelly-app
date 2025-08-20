import { View } from 'react-native';
import React from 'react';
import styles from './style';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import PrimaryButton from '../PrimaryButton';
import { BookingStackParams } from '../../navigation/types';

const ResetDoneButton = () => {
  const navigation = useNavigation<NavigationProp<BookingStackParams>>();
  return (
    <View style={styles.container}>
      <View style={styles.resetButton}>
        <PrimaryButton title="Reset" variant="secondary" />
      </View>
      <View style={styles.doneButton}>
        <PrimaryButton
          title="Done"
          variant="primary"
          onPress={() => navigation.goBack()}
        />
      </View>
    </View>
  );
};

export default ResetDoneButton;
