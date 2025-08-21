import React from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import Filter from '../../components/Filter';
import { FlatList, View } from 'react-native';
import styles from './style';
import { hotelData } from '../../types/data';
import HotelItem from '../../components/HotelItem';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';
import { BookingStackParams } from '../../navigation/types';
import en from '../../translations/en';

const HotelsScreen = () => {
  const navigation = useNavigation<NavigationProp<BookingStackParams>>();
  return (
    <Layout stickyHeaderIndices={[0]} notScrolled>
      <View>
        <Header back text={en.common.hotel} />
        <Filter
          text={en.hotelsScreen.text}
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
          contentContainerStyle={styles.flatlsit}
          showsVerticalScrollIndicator={false}
          bounces={false}
        />
      </View>
    </Layout>
  );
};

export default HotelsScreen;
