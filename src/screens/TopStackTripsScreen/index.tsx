import { View, FlatList } from 'react-native';
import React from 'react';
import { data1 } from '../../types/data';
import CardItem from '../../components/CardItem';
import styles from './style';

const TopStackTripsScreen = () => {
  return (
    <View style={styles.flatlistContainer}>
      <FlatList
        data={data1}
        renderItem={({ item }) => <CardItem verticle Data={item} />}
        numColumns={2}
        bounces={false}
        contentContainerStyle={styles.flatlsitStyle}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default TopStackTripsScreen;
