import { View, FlatList } from 'react-native';
import React from 'react';
import { data1 } from '../../types/data';
import HistoryItem from '../../components/HistoryItem';
import styles from './style';

const TripsHistoryScreen = () => {
  return (
    <View style={styles.container}>
      <FlatList
        data={data1}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.flatlistStyle}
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

export default TripsHistoryScreen;
