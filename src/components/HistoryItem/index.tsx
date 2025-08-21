import { View, Text } from 'react-native';
import React from 'react';
import styles from './style';
import DashedLine from '../DashedLine';
import NameValue from '../NameValue';
import en from '../../translations/en';

type HistoryItemProps = {
  title?: string;
  location?: string;
  date?: string;
};

const HistoryItem = ({ title, location, date }: HistoryItemProps) => {
  return (
    <View>
      <View style={styles.firstContainer}>
        <Text style={styles.title}>{title}</Text>
      </View>
      <DashedLine />
      <View style={styles.secondContainer}>
        <NameValue name={en.common.date} value={date as string} />
        <NameValue name={en.common.location} value={location as string} />
      </View>
    </View>
  );
};

export default HistoryItem;
