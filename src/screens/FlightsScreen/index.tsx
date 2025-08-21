import React from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import FlightDays from '../../components/FlightsDays';
import { FlatList, View } from 'react-native';
import styles from './style';
import Filter from '../../components/Filter';
import { flightTickets } from '../../types/data';
import FlightItem from '../../components/FlightItem';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';
import { BookingStackParams } from '../../navigation/types';
import en from '../../translations/en';

const FlightsScreen = () => {
  const navigation = useNavigation<NavigationProp<BookingStackParams>>();

  return (
    <Layout notScrolled>
      <Header back text={en.flightsScreen.header} />
      <View style={styles.mainContainer}>
        <View>
          <FlightDays />
        </View>
        <Filter
          text={en.flightsScreen.filter}
          style={styles.filter}
          onPress={() => navigation.navigate(Route.TransportFilters)}
        />
        <FlatList
          data={flightTickets}
          renderItem={({ item }) => (
            <FlightItem
              flight={item}
              onPress={() => navigation.navigate(Route.SelectedSeats, { item })}
            />
          )}
          keyExtractor={item => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.flatList}
          bounces={false}
        />
      </View>
    </Layout>
  );
};

export default FlightsScreen;
