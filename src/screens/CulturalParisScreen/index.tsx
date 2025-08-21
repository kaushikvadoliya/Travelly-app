import { Image, Text, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import {
  NavigationProp,
  RouteProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import { BookingStackParams } from '../../navigation/types';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import styles from './style';
import { View } from 'react-native';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import {
  faHeart,
  faLocationDot,
  faStar,
} from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { color } from '../../utils/color';
import { faCalendar } from '@fortawesome/free-regular-svg-icons';
import BookingPrice from '../../components/BookingPrice';
import { Route } from '../../navigation/Route';
import { Images } from '../../utils/Images';
import en from '../../translations/en';

const CulturalParisScreen = () => {
  const route = useRoute<RouteProp<BookingStackParams, 'CulturalParis'>>();
  const { item } = route.params;
  const [favourite, setFavourite] = useState(false);
  const navigation = useNavigation<NavigationProp<BookingStackParams>>();
  return (
    <>
      <Layout>
        <Header back text={item.title} />
        <View style={styles.mainContainer}>
          <Image style={styles.image} source={{ uri: item.image }} />
          <View style={styles.container}>
            <Text style={styles.title}>{item.title}</Text>
            <View style={styles.iconContainer}>
              <FontAwesomeIcon
                icon={faStar as IconProp}
                color={color.primary}
                size={20}
              />
              <Text style={styles.rating}>{item.rating}</Text>
              <TouchableOpacity
                style={styles.heartContainer}
                onPress={() => setFavourite(!favourite)}
              >
                <FontAwesomeIcon
                  icon={faHeart as IconProp}
                  size={20}
                  color={favourite ? color.red : color.grey}
                />
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.locationdateContainer}>
            <View style={styles.locationContainer}>
              <FontAwesomeIcon
                icon={faLocationDot as IconProp}
                size={20}
                color={color.darkGreen}
              />
              <Text style={styles.location}>{item.location}</Text>
            </View>
            <View style={styles.locationContainer}>
              <FontAwesomeIcon
                icon={faCalendar as IconProp}
                size={20}
                color={color.darkGreen}
              />
              <Text style={styles.location}>{item.date}</Text>
            </View>
          </View>
          <View style={styles.detailsContainer}>
            <Text style={styles.what}>{en.particularTripScreen.what}</Text>
            <Text style={styles.included}>{item.included}</Text>
            <Text style={styles.description} numberOfLines={4}>
              {item.description}
            </Text>
          </View>
          <Text style={styles.LocationText}>{en.common.location}</Text>
          <Image style={styles.mapImage} source={Images.map} />
        </View>
      </Layout>
      <View style={styles.bookingContainer}>
        <BookingPrice
          price={300}
          text={en.common.person}
          onPress={() => navigation.navigate(Route.TripsBooking, { item })}
        />
      </View>
    </>
  );
};

export default CulturalParisScreen;
