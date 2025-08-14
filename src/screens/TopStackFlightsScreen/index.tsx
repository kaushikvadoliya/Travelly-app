import { View } from 'react-native';
import React from 'react';
import { FlatList } from 'react-native-gesture-handler';
import FlightItem from '../../components/FlightItem';
import styles from './style';
import { flightTickets } from '../../types/data';

const TopStackFlightsScreen = () => {
  return (
    <View style={styles.flatlistContainer}>
      <FlatList
        data={flightTickets}
        renderItem={({ item }) => <FlightItem flight={item} />}
        showsVerticalScrollIndicator={false}
        // eslint-disable-next-line react-native/no-inline-styles
        contentContainerStyle={{ gap: 20 }}
      />
    </View>
  );
};

export default TopStackFlightsScreen;
