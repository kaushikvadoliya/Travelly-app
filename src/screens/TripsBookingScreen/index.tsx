import React from 'react';
import Layout from '../../components/Layout';
import styles from './style';
import { Image, Text, View } from 'react-native';
import { Images } from '../../utils/Images';
import Header from '../../components/Header';
import {
  NavigationProp,
  RouteProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import { BookingStackParams } from '../../navigation/types';
import Barcode from '../../components/Barcode';
import PrimaryButton from '../../components/PrimaryButton';
import NameValue from '../../components/NameValue';
import DashedLine from '../../components/DashedLine';
import { Route } from '../../navigation/Route';
import en from '../../translations/en';

const TripsBookingScreen = () => {
  const route = useRoute<RouteProp<BookingStackParams, 'TripsBooking'>>();
  const { item } = route.params;
  const navigation = useNavigation<NavigationProp<BookingStackParams>>();

  return (
    <>
      <Layout>
        <Header back text={en.common.booking} />
        <View style={styles.mainContainer}>
          <View style={styles.container}>
            <Image
              style={styles.image}
              resizeMode="contain"
              source={Images.paris}
            />
            <Text style={styles.text}>{item.title}</Text>
          </View>
          <DashedLine />
          <View style={styles.barcodeContainer}>
            <View style={styles.detailsContainer}>
              <NameValue name={en.common.date} value={item.date as string} />
              <NameValue name={en.common.place} value={item.location} />
            </View>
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

export default TripsBookingScreen;
