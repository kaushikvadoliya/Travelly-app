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
        bounces={false}
        renderItem={({ item }) => <FlightItem flight={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.flatlist}
      />
    </View>
  );
};

export default TopStackFlightsScreen;
