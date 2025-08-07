import React from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import Filter from '../../components/Filter';
import { FlatList, View } from 'react-native';
import styles from './style';
import { hotelData } from '../../types/data';
import HotelList from '../../components/HotelList';

const HotelsScreen = () => {
  return (
    <Layout stickyHeaderIndices={[0]}>
      <View>
        <Header back text="Hotels" />
        <Filter text="14 hotels avilable in london" style={styles.filter} />
      </View>
      <View style={styles.container}>
        <FlatList
          data={hotelData}
          renderItem={({ item }) => <HotelList Hotel={item} />}
          numColumns={2}
          // eslint-disable-next-line react-native/no-inline-styles
          contentContainerStyle={{ gap: 20 }}
        />
      </View>
    </Layout>
  );
};

export default HotelsScreen;
