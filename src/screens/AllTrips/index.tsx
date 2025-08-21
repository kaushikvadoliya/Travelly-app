import React from 'react';
import Layout from '../../components/Layout';
import Filter from '../../components/Filter';
import Header from '../../components/Header';
import { FlatList } from 'react-native-gesture-handler';
import { data1 } from '../../types/data';
import CardItem from '../../components/CardItem';
import { View } from 'react-native';
import styles from './style';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';
import { BookingStackParams } from '../../navigation/types';
import en from '../../translations/en';

const AllTrips = () => {
  const navigation = useNavigation<NavigationProp<BookingStackParams>>();

  return (
    <Layout stickyHeaderIndices={[0]} notScrolled bounces={false}>
      <View>
        <Header back text={en.common.trips} />
        <Filter
          text={en.allTrips.eightTripsAvailableInParis}
          onPress={() => navigation.navigate(Route.Filters, { isTrip: true })}
          style={styles.filter}
        />
      </View>
      <View style={styles.flatlistContainer}>
        <FlatList
          data={data1}
          renderItem={({ item }) => (
            <CardItem
              verticle
              Data={item}
              onPress={() => navigation.navigate(Route.CulturalParis, { item })}
            />
          )}
          numColumns={2}
          contentContainerStyle={styles.flatlist}
          showsVerticalScrollIndicator={false}
          bounces={false}
        />
      </View>
    </Layout>
  );
};

export default AllTrips;
