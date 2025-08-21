import { View, Text } from 'react-native';
import React from 'react';
import PrimaryButton from '../PrimaryButton';
import styles from './style';
import en from '../../translations/en';

type Props = {
  firstField?: string;
  secondField?: string;
  firstValue?: string;
  secondValue?: string;
  onPress?: () => void;
};

const ContinueContainer = ({
  firstField,
  secondField,
  firstValue,
  secondValue,
  onPress,
}: Props) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.firstContainer}>
        <View style={styles.container}>
          <Text style={styles.nameText}>{firstField}</Text>
          <Text style={styles.valueText}>{firstValue}</Text>
        </View>
        <View style={styles.container}>
          <Text style={styles.nameText}>{secondField}</Text>
          <Text style={styles.valueText}>{secondValue}</Text>
        </View>
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton title={en.common.continue} onPress={onPress} />
      </View>
    </View>
  );
};

export default ContinueContainer;
