import React from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { BookinStackParams } from '../../navigation/types';
import { Text, View } from 'react-native';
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

const ParticularHotelScreen = () => {
  const route = useRoute<RouteProp<BookinStackParams, 'ParticularHotel'>>();
  const { item } = route.params;
  const navigation = useNavigation<any>();

  return (
    <>
      <Layout>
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
            <FacilitiesIcon
              text="Facilities"
              iconArray={[
                faMugHot,
                faUtensils,
                faWifi,
                faSnowflake,
                faDumbbell,
              ]}
            />
          </View>
          <View style={styles.descriptionContainer}>
            <Text style={styles.description}>Description</Text>
            <Text style={styles.text}>{item.description}</Text>
          </View>
          <Text style={styles.galleryText}>Gallery</Text>
        </View>
      </Layout>
      <View style={styles.buttonContainer}>
        <BookingPrice
          price={item.price}
          text="night"
          onPress={() => navigation.navigate(Route.BookingRoom, { item })}
        />
      </View>
    </>
  );
};

export default ParticularHotelScreen;
