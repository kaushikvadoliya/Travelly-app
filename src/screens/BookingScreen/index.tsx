import React from 'react';
import { View } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';

import Layout from '../../components/Layout';
import Header from '../../components/Header';
import BookingButton from '../../components/BookingButton';
import { Images } from '../../utils/Images';
import styles from './style';
import { Route } from '../../navigation/Route';
import { BookingStackParams } from '../../navigation/types';
import en from '../../translations/en';

const BookingScreen = () => {
  const navigation = useNavigation<NavigationProp<BookingStackParams>>();

  const bookingOptions = [
    {
      image: Images.trips,
      text: en.common.trips,
      route: Route.TripBooking,
    },
    {
      image: Images.hotels,
      text: en.common.hotel,
      route: Route.ApartmentBooking,
    },
    {
      image: Images.transport,
      text: en.common.transport,
      route: Route.TransportBooking,
    },
    {
      image: Images.event,
      text: en.common.events,
      route: Route.EventBooking,
    },
  ];

  return (
    <Layout style={styles.mainContainer} bounces={false}>
      <Header text={en.common.booking} />
      <View style={styles.container}>
        {bookingOptions.map((item, index) => (
          <BookingButton
            key={index}
            image={item.image}
            text={item.text}
            onPress={() => navigation.navigate(item.route)}
          />
        ))}
      </View>
    </Layout>
  );
};

export default BookingScreen;
