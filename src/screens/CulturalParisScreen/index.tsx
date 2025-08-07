import { Image, Text, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { BookinStackParams } from '../../navigation/types';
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

const CulturalParisScreen = () => {
  const route = useRoute<RouteProp<BookinStackParams, 'CulturalParis'>>();
  const { Data } = route.params;
  const [favourite, setFavourite] = useState(false);
  const navigation = useNavigation<any>();
  return (
    <>
      <Layout>
        <Header back text={Data.title} />
        <View style={styles.mainContainer}>
          <Image style={styles.image} source={{ uri: Data.image }} />
          <View style={styles.container}>
            <Text style={styles.title}>{Data.title}</Text>
            <View style={styles.iconContainer}>
              <FontAwesomeIcon
                icon={faStar as IconProp}
                color={color.primary}
                size={20}
              />
              <Text style={styles.rating}>{Data.rating}</Text>
              <TouchableOpacity
                style={styles.heartContainer}
                onPress={() => setFavourite(!favourite)}
              >
                <FontAwesomeIcon
                  icon={faHeart as IconProp}
                  size={20}
                  color={favourite ? 'red' : 'darkgrey'}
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
              <Text style={styles.location}>{Data.location}</Text>
            </View>
            <View style={styles.locationContainer}>
              <FontAwesomeIcon
                icon={faCalendar as IconProp}
                size={20}
                color={color.darkGreen}
              />
              <Text style={styles.location}>{Data.date}</Text>
            </View>
          </View>
          <View style={styles.detailsContainer}>
            <Text style={styles.what}>What is included?</Text>
            <Text style={styles.included}>{Data.included}</Text>
            <Text style={styles.description} numberOfLines={4}>
              {Data.description}
            </Text>
          </View>
          <Text style={styles.LocationText}>Location</Text>
          <Image
            style={styles.mapImage}
            source={{
              uri: 'https://staticmapmaker.com/img/google-placeholder.png',
            }}
          />
        </View>
      </Layout>
      <View style={styles.bookingContainer}>
        <BookingPrice
          price={300}
          text="Person"
          onPress={() => navigation.navigate(Route.TripsBooking, { Data })}
        />
      </View>
    </>
  );
};

export default CulturalParisScreen;
