import { FlatList, Text } from 'react-native';
import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import styles from './style';
import SearchField from '../../components/SearchField';
import ServiceIcons from '../../components/ServiceIcons';
import SuggestionPanel from '../../components/SuggestionPanel';
import { data1, data2 } from '../../types/data';
import CardItem from '../../components/CardItem';
import Layout from '../../components/Layout';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';
import { BookingParams } from '../../navigation/types';
import en from '../../translations/en';

const HomeScreen = () => {
  const [search, setSearch] = useState('');
  const [filteredData1, setFilteredData1] = useState(data1);
  const [filteredData2, setFilteredData2] = useState(data2);
  const navigation = useNavigation<NavigationProp<BookingParams>>();

  const handleSearch = () => {
    const results1 = data1.filter(trip =>
      trip.title?.toLowerCase().includes(search.toLowerCase()),
    );
    const results2 = data2.filter(trip =>
      trip.title?.toLowerCase().includes(search.toLowerCase()),
    );
    setFilteredData1(results1);
    setFilteredData2(results2);
  };

  useEffect(() => {
    if (search.length === 0) {
      setFilteredData1(data1);
      setFilteredData2(data2);
    }
  }, [search]);

  return (
    <Layout
      contentContainerStyle={styles.mainContainer}
      stickyHeaderIndices={[1]}
      bounces={false}
    >
      <View style={styles.container}>
        <View style={styles.headerContainer}>
          <Text style={styles.homeName}>{en.homeScreen.title}</Text>
          <Text style={styles.header}>{en.homeScreen.subtitle}</Text>
        </View>
        <View style={styles.searchContainer}>
          <SearchField
            placeholder={en.common.search}
            value={search}
            onChangeText={setSearch}
            onPress={handleSearch}
          />
        </View>
      </View>

      <View style={styles.suggestionPanel}>
        <SuggestionPanel />
      </View>

      <>
        <View style={styles.bookingTextContainer}>
          <Text style={styles.bookingText}>
            {en.homeScreen.booking_services}
          </Text>
        </View>
        <View style={styles.iconContainer}>
          <ServiceIcons />
        </View>
      </>

      <View style={styles.flatlistContainer}>
        {filteredData1.length > 0 && (
          <>
            <Text style={styles.flatlistText}>{en.common.all}</Text>
            <FlatList
              data={filteredData1}
              renderItem={({ item }) => (
                <CardItem
                  Data={item}
                  onPress={() =>
                    navigation.navigate(Route.BookingStack, {
                      screen: Route.CulturalParis,
                      params: { item },
                    })
                  }
                />
              )}
              contentContainerStyle={styles.flatlist}
              showsHorizontalScrollIndicator={false}
              horizontal
            />
          </>
        )}
        {filteredData2.length > 0 && (
          <>
            <Text style={styles.flatlistText}>{en.common.recommended}</Text>
            <FlatList
              data={filteredData2}
              renderItem={({ item }) => (
                <CardItem
                  Data={item}
                  onPress={() =>
                    navigation.navigate(Route.BookingStack, {
                      screen: Route.CulturalParis,
                      params: { item },
                    })
                  }
                />
              )}
              contentContainerStyle={styles.flatlist}
              showsHorizontalScrollIndicator={false}
              horizontal
            />
          </>
        )}
        {filteredData1.length > 0 && (
          <>
            <Text style={styles.flatlistText}>{en.common.hot_offers}</Text>
            <FlatList
              data={filteredData1}
              renderItem={({ item }) => (
                <CardItem
                  Data={item}
                  onPress={() =>
                    navigation.navigate(Route.BookingStack, {
                      screen: Route.CulturalParis,
                      params: { item },
                    })
                  }
                />
              )}
              contentContainerStyle={styles.flatlist}
              showsHorizontalScrollIndicator={false}
              horizontal
            />
          </>
        )}
      </View>
    </Layout>
  );
};

export default HomeScreen;
