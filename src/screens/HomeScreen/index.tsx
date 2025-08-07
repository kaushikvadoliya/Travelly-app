/* eslint-disable react-native/no-inline-styles */
import { FlatList, ScrollView, Text } from 'react-native';
import React from 'react';
import { View } from 'react-native';
import styles from './style';
import SearchField from '../../components/SearchField';
import ServiceIcons from '../../components/ServiceIcons';
import SuggestionPanel from '../../components/SuggestionPanel';
import { data1, data2 } from '../../types/data';
import CardItem from '../../components/CardItem';
import Layout from '../../components/Layout';

const HomeScreen = () => {
  return (
    <Layout
      contentContainerStyle={{ alignItems: 'center' }}
      stickyHeaderIndices={[1]}
    >
      <>
        <View style={styles.headerContainer}>
          <Text style={styles.homeName}>Discover</Text>
          <Text style={styles.header}>
            Explore the best places in the world!
          </Text>
        </View>
        <View style={styles.searchContainer}>
          <SearchField />
        </View>
      </>

      <View style={styles.suggestionPanel}>
        <SuggestionPanel />
      </View>

      <>
        <View style={styles.bookingTextContainer}>
          <Text style={styles.bookingText}>Booking Services</Text>
        </View>
        <View style={styles.iconContainer}>
          <ServiceIcons />
        </View>
      </>

      <ScrollView
        contentContainerStyle={styles.flatlistContainer}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.flatlistText}>All</Text>
        <FlatList
          data={data1}
          renderItem={({ item }) => <CardItem Data={item} />}
          contentContainerStyle={{ gap: 20 }}
          showsHorizontalScrollIndicator={false}
          horizontal
        />
        <Text style={styles.flatlistText}>Recomended</Text>
        <FlatList
          data={data2}
          renderItem={({ item }) => <CardItem Data={item} />}
          contentContainerStyle={{ gap: 20 }}
          showsHorizontalScrollIndicator={false}
          horizontal
        />
        <Text style={styles.flatlistText}>Hot offers</Text>
        <FlatList
          data={data1}
          renderItem={({ item }) => <CardItem Data={item} />}
          contentContainerStyle={{ gap: 20 }}
          showsHorizontalScrollIndicator={false}
          horizontal
        />
      </ScrollView>
    </Layout>
  );
};

export default HomeScreen;
