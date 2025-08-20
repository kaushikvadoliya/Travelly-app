import { View } from 'react-native';
import React from 'react';
import { FlatList } from 'react-native-gesture-handler';
import EventCard from '../../components/EventCard';
import { events } from '../../types/data';
import styles from './style';

const TopStackEventsScreen = () => {
  return (
    <View style={styles.flatlistContainer}>
      <FlatList
        data={events}
        renderItem={({ item }) => <EventCard event={item} />}
        numColumns={2}
        bounces={false}
        contentContainerStyle={styles.flatlsitStyle}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default TopStackEventsScreen;
