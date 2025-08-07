/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import Layout from '../../components/Layout';
import Filter from '../../components/Filter';
import Header from '../../components/Header';
import { FlatList } from 'react-native-gesture-handler';
import { data1, data2 } from '../../types/data';
import CardItem from '../../components/CardItem';
import { View } from 'react-native';
import styles from './style';
import { useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const AllTrips = () => {
  const navigation = useNavigation<any>();
  const { bottom } = useSafeAreaInsets();

  return (
    <Layout
      stickyHeaderIndices={[0]}
      contentContainerStyle={{ paddingBottom: bottom }}
    >
      <View>
        <Header back text="Trips" />
        <Filter
          text="9 trips available in paris"
          onPress={() => navigation.navigate(Route.Filters)}
          style={styles.filter}
        />
      </View>
      <View style={styles.flatlistContainer}>
        <FlatList
          data={data1}
          renderItem={({ item }) => <CardItem Data={item} />}
          contentContainerStyle={{ gap: 20 }}
          showsHorizontalScrollIndicator={false}
          horizontal
        />
        <FlatList
          data={data2}
          renderItem={({ item }) => <CardItem Data={item} />}
          contentContainerStyle={{ gap: 20 }}
          showsHorizontalScrollIndicator={false}
          horizontal
        />
        <FlatList
          data={data1}
          renderItem={({ item }) => <CardItem Data={item} />}
          contentContainerStyle={{ gap: 20 }}
          showsHorizontalScrollIndicator={false}
          horizontal
        />
      </View>
    </Layout>
  );
};

export default AllTrips;
