import { View, FlatList } from 'react-native';
import React from 'react';
import styles from './style';
import HotelItem from '../../components/HotelItem';
import { hotelData } from '../../types/data';

const TopStackHotelsScreen = () => {
  return (
    <View style={styles.flatlistContainer}>
      <FlatList
        data={hotelData}
        renderItem={({ item }) => <HotelItem Hotel={item} />}
        numColumns={2}
        bounces={false}
        contentContainerStyle={styles.flatlsitStyle}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default TopStackHotelsScreen;
