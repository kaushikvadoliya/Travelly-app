import React from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { FlatList, View } from 'react-native';
import { events } from '../../types/data';
import EventCard from '../../components/EventCard';
import Filter from '../../components/Filter';
import styles from './style';
import { useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';

const EventsScreen = () => {
  const navigation = useNavigation<any>();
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
          data={events}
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
          contentContainerStyle={{ gap: 25 }}
        />
      </View>
    </Layout>
  );
};

export default EventsScreen;
