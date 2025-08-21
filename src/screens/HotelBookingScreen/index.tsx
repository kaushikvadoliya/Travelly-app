import { View, Image, Text } from 'react-native';
import React from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { Images } from '../../utils/Images';
import styles from './style';
import {
  NavigationProp,
  RouteProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import { BookingStackParams } from '../../navigation/types';
import NameValue from '../../components/NameValue';
import Barcode from '../../components/Barcode';
import DashedLine from '../../components/DashedLine';
import PrimaryButton from '../../components/PrimaryButton';
import { Route } from '../../navigation/Route';
import en from '../../translations/en';

const HotelBookingScreen = () => {
  const route = useRoute<RouteProp<BookingStackParams, 'HotelBooking'>>();
  const { item } = route.params;
  const navigation = useNavigation<NavigationProp<BookingStackParams>>();

  return (
    <>
      <Layout>
        <Header back text={en.common.booking} />
        <View style={styles.mainContainer}>
          <View style={styles.firstContainer}>
            <Image source={Images.hotels} style={styles.image} />
            <Text style={styles.title}>{item.title}</Text>
          </View>
          <DashedLine />
          <View style={styles.secondContainer}>
            <NameValue
              name={en.common.arrival}
              value={en.common.departureTime}
            />
            <NameValue
              name={en.common.departure}
              value={en.common.departureTime}
            />
          </View>
          <DashedLine />
          <View style={styles.thirdContainer}>
            <NameValue
              name={en.apartmentBookingScreen.resident}
              value={en.bookingHotelScreen.resident}
            />
            <NameValue
              name={en.bookingHotelScreen.room}
              value={en.bookingHotelScreen.family}
            />
            <NameValue
              name={en.common.nights}
              value={en.bookingHotelScreen.nights}
            />
          </View>
          <View style={styles.barcodeContainer}>
            <Barcode />
          </View>
        </View>
      </Layout>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title={en.common.downloadBooking}
          onPress={() => navigation.navigate(Route.Confirmation)}
        />
      </View>
    </>
  );
};

export default HotelBookingScreen;
