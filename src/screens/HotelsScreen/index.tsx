import React from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import Filter from '../../components/Filter';
import { FlatList, View } from 'react-native';
import styles from './style';
import { hotelData } from '../../types/data';
import HotelItem from '../../components/HotelItem';
import { useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';

const HotelsScreen = () => {
  const navigation = useNavigation<any>();
  return (
    <Layout stickyHeaderIndices={[0]} notScrolled>
      <View>
        <Header back text="Hotels" />
        <Filter
          text="14 hotels avilable in london"
          onPress={() => navigation.navigate(Route.Filters, { isTrip: false })}
          style={styles.filter}
        />
      </View>
      <View style={styles.container}>
        <FlatList
          data={hotelData}
          renderItem={({ item }) => (
            <HotelItem
              Hotel={item}
              onPress={() =>
                navigation.navigate(Route.ParticularHotel, { item })
              }
            />
          )}
          numColumns={2}
          keyExtractor={item => item.id.toString()}
          // eslint-disable-next-line react-native/no-inline-styles
          contentContainerStyle={{ gap: 25 }}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </Layout>
  );
};

export default HotelsScreen;
