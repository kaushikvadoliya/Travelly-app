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
import { Image, Text, View } from 'react-native';
import styles from './style';
import DashedLine from '../../components/DashedLine';
import NameValue from '../../components/NameValue';
import { Images } from '../../utils/Images';
import Barcode from '../../components/Barcode';
import PrimaryButton from '../../components/PrimaryButton';
import { Route } from '../../navigation/Route';
import en from '../../translations/en';

const EventTicketScreen = () => {
  const route = useRoute<RouteProp<BookingStackParams, 'Payment'>>();
  const { item } = route.params;
  const navigation = useNavigation<NavigationProp<BookingStackParams>>();
  return (
    <>
      <Layout>
        <Header back text={en.common.booking} />
        <View style={styles.mainContainer}>
          <View style={styles.firstContainer}>
            <Image style={styles.image} source={Images.event} />
            <Text style={styles.title}>{item.title}</Text>
          </View>
          <DashedLine />
          <View style={styles.secondContainer}>
            <View style={styles.upeerContainer}>
              <NameValue name={en.common.time} value={item.date} />
              <NameValue name={en.common.time} value={item.time} />
            </View>
            <View>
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

export default EventTicketScreen;
