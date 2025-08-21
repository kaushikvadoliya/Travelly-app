/* eslint-disable @typescript-eslint/no-shadow */
import React from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import {
  NavigationProp,
  RouteProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import { BookingStackParams } from '../../navigation/types';
import { FlatList, Text, View } from 'react-native';
import { Image } from 'react-native';
import styles from './style';
import {
  faDumbbell,
  faLocationDot,
  faMugHot,
  faSnowflake,
  faUtensils,
  faWifi,
} from '@fortawesome/free-solid-svg-icons';
import { color } from '../../utils/color';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import Stars from '../../components/Stars';
import FacilitiesIcon from '../../components/FacilitiesIcon';
import BookingPrice from '../../components/BookingPrice';
import { Route } from '../../navigation/Route';
import { Category } from '../TransportBookingScrren';
import { hotels } from './data';
import GalleryItem from '../../components/GallaryItem';
import en from '../../translations/en';

export const dataArray: Category[] = [
  { id: 1, icon: faMugHot, name: 'Coffee', selected: false },
  { id: 2, icon: faUtensils, name: 'Food', selected: false },
  { id: 3, icon: faWifi, name: 'Wi-Fi', selected: false },
  { id: 4, icon: faSnowflake, name: 'AC/Cold', selected: false },
  { id: 5, icon: faDumbbell, name: 'Gym', selected: false },
];

const ParticularHotelScreen = () => {
  const route = useRoute<RouteProp<BookingStackParams, 'ParticularHotel'>>();
  const { item } = route.params;
  const navigation = useNavigation<NavigationProp<BookingStackParams>>();

  return (
    <>
      <Layout bounces={false}>
        <Header text={item.title} back />
        <View style={styles.mainContainer}>
          <Image style={styles.image} source={{ uri: item.image }} />
          <View style={styles.container}>
            <Text style={styles.title}>{item.title}</Text>
            <Stars />
          </View>
          <View style={styles.locationContainer}>
            <FontAwesomeIcon
              icon={faLocationDot as IconProp}
              size={20}
              color={color.darkGreen}
            />
            <Text style={styles.location}>{item.location}</Text>
          </View>
          <View style={styles.facilitieContainer}>
            <FacilitiesIcon text={en.common.facilities} iconArray={dataArray} />
          </View>
          <View style={styles.descriptionContainer}>
            <Text style={styles.description}>{en.common.description}</Text>
            <Text style={styles.text}>{item.description}</Text>
          </View>
          <Text style={styles.galleryText}>{en.common.gallery}</Text>
        </View>
        <View>
          <FlatList
            data={hotels}
            renderItem={({ item }) => <GalleryItem image={item.image} />}
            numColumns={3}
            keyExtractor={item => item.id.toString()}
            contentContainerStyle={styles.flatlist}
            scrollEnabled={false}
          />
        </View>
      </Layout>
      <View style={styles.buttonContainer}>
        <BookingPrice
          price={item.price as number}
          text={en.common.night}
          onPress={() => navigation.navigate(Route.BookingRoom, { item })}
        />
      </View>
    </>
  );
};

export default ParticularHotelScreen;
