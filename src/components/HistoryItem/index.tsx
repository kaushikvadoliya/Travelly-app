import { View, Text } from 'react-native';
import React from 'react';
import styles from './style';
import DashedLine from '../DashedLine';
import NameValue from '../NameValue';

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
        <NameValue name="Date" value={date as string} />
        <NameValue name="Location" value={location as string} />
      </View>
    </View>
  );
};

export default HistoryItem;
