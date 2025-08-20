import { View, FlatList } from 'react-native';
import React from 'react';
import { hotelData } from '../../types/data';
import HistoryItem from '../../components/HistoryItem';
import styles from './style';

const HotelsHistoryScreen = () => {
  return (
    <View style={styles.container}>
      <FlatList
        data={hotelData}
        contentContainerStyle={styles.flatlistStyle}
        showsVerticalScrollIndicator={false}
        bounces={false}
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

export default HotelsHistoryScreen;
