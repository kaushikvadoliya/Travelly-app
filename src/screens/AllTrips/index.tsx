/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import Layout from '../../components/Layout';
import Filter from '../../components/Filter';
import Header from '../../components/Header';
import { FlatList } from 'react-native-gesture-handler';
import { data1 } from '../../types/data';
import CardItem from '../../components/CardItem';
import { View } from 'react-native';
import styles from './style';
import { useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';

const AllTrips = () => {
  const navigation = useNavigation<any>();

  return (
    <Layout stickyHeaderIndices={[0]} notScrolled>
      <View>
        <Header back text="Trips" />
        <Filter
          text="9 trips available in paris"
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
          contentContainerStyle={{
            paddingBottom: 140,
            gap: 25,
          }}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </Layout>
  );
};

export default AllTrips;
