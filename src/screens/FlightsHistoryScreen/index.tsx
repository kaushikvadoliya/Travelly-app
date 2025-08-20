import { View } from 'react-native';
import React from 'react';
import { FlatList } from 'react-native-gesture-handler';
import { flightTickets } from '../../types/data';
import HistoryItem from '../../components/HistoryItem';
import styles from './style';

const FlightsHistoryScreen = () => {
  return (
    <View style={styles.container}>
      <FlatList
        data={flightTickets}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.flatlistStyle}
        bounces={false}
        renderItem={({ item }) => (
          <HistoryItem
            title={item.airline}
            date={item.date}
            location={item.fromCity}
          />
        )}
      />
    </View>
  );
};

export default FlightsHistoryScreen;
