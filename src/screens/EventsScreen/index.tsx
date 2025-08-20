import React from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { FlatList, View } from 'react-native';
import EventCard from '../../components/EventCard';
import Filter from '../../components/Filter';
import styles from './style';
import {
  NavigationProp,
  RouteProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import { Route } from '../../navigation/Route';
import { BookingStackParams } from '../../navigation/types';

const EventsScreen = () => {
  const navigation = useNavigation<NavigationProp<BookingStackParams>>();
  const route = useRoute<RouteProp<BookingStackParams, 'Events'>>();
  const { selectedEvent } = route.params;
  return (
    <Layout notScrolled>
      <Header back text="Events" />
      <View style={styles.filterContainer}>
        <Filter
          text="9 evetns available in New York"
          onPress={() => navigation.navigate(Route.EventsFilters)}
        />
      </View>
      <View style={styles.container}>
        <FlatList
          data={selectedEvent}
          numColumns={2}
          renderItem={({ item }) => (
            <EventCard
              event={item}
              onPress={() =>
                navigation.navigate(Route.ParticularEvent, { item })
              }
            />
          )}
          keyExtractor={item => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.flatlist}
          bounces={false}
        />
      </View>
    </Layout>
  );
};

export default EventsScreen;
