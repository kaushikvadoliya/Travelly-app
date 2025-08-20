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

const HotelBookingScreen = () => {
  const route = useRoute<RouteProp<BookingStackParams, 'HotelBooking'>>();
  const { item } = route.params;
  const navigation = useNavigation<NavigationProp<BookingStackParams>>();

  return (
    <>
      <Layout>
        <Header back text="Booking" />
        <View style={styles.mainContainer}>
          <View style={styles.firstContainer}>
            <Image source={Images.hotels} style={styles.image} />
            <Text style={styles.title}>{item.title}</Text>
          </View>
          <DashedLine />
          <View style={styles.secondContainer}>
            <NameValue name="Arrival" value="Jun 02,2022" />
            <NameValue name="Departure" value="Jun 12 2022" />
          </View>
          <DashedLine />
          <View style={styles.thirdContainer}>
            <NameValue name="Residents" value="2 Adult & 1 Kid" />
            <NameValue name="Room" value="Family" />
            <NameValue name="Nights" value="10" />
          </View>
          <View style={styles.barcodeContainer}>
            <Barcode />
          </View>
        </View>
      </Layout>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="Download booking"
          onPress={() => navigation.navigate(Route.Confirmation)}
        />
      </View>
    </>
  );
};

export default HotelBookingScreen;
