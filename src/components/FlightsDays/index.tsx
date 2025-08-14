import { Pressable, ScrollView, Text } from 'react-native';
import React, { useState } from 'react';
import { days } from '../../types/data';
import styles from './style';

const FlightDays = () => {
  const [selected, setSelected] = useState('TH');
  return (
    <ScrollView
      horizontal
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {days.map(item => (
        <Pressable
          key={item.id}
          onPress={() => setSelected(item.label)}
          style={selected === item.label ? styles.active : styles.inActive}
        >
          <Text style={styles.label}>{item.label}</Text>
          <Text style={styles.date}>{item.date}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
};

export default FlightDays;
