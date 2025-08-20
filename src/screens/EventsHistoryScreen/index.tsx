import { View, FlatList } from 'react-native';
import React from 'react';
import { events } from '../../types/data';
import HistoryItem from '../../components/HistoryItem';
import styles from './style';

const EventsHistoryScreen = () => {
  return (
    <View style={styles.container}>
      <FlatList
        data={events}
        bounces={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.flatlistStyle}
        renderItem={({ item }) => (
          <HistoryItem
            title={item.title}
            date={item.date}
            location={item.location}
          />
        )}
      />
    </View>
  );
};

export default EventsHistoryScreen;
