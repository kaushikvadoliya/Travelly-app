import React from 'react';
import Layout from '../../components/Layout';
import { Images } from '../../utils/Images';
import BookingButton from '../../components/BookingButton';
import { View } from 'react-native';
import styles from './style';
import { useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';
import Header from '../../components/Header';

const BookingScreen = () => {
  const navigation = useNavigation<any>();
  return (
    // eslint-disable-next-line react-native/no-inline-styles
    <Layout style={{ paddingHorizontal: 16 }}>
      <Header text="Booking" />
      <View style={styles.container}>
        <BookingButton
          image={Images.trips}
          text="Trips"
          onPress={() => navigation.navigate(Route.TripBooking)}
        />
        <BookingButton
          image={Images.hotels}
          text="Hotels"
          onPress={() => navigation.navigate(Route.ApartmentBooking)}
        />
        <BookingButton
          image={Images.transport}
          text="Transportaions"
          onPress={() => navigation.navigate(Route.TransportBooking)}
        />
        <BookingButton
          image={Images.event}
          text="Event Booking"
          onPress={() => navigation.navigate(Route.EventBooking)}
        />
      </View>
    </Layout>
  );
};

export default BookingScreen;
