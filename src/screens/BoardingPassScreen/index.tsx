import React from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { Image, Text, View } from 'react-native';
import DashedLine from '../../components/DashedLine';
import { Images } from '../../utils/Images';
import styles from './style';
import NameValue from '../../components/NameValue';
import { BookingStackParams } from '../../navigation/types';
import {
  NavigationProp,
  RouteProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import Barcode from '../../components/Barcode';
import PrimaryButton from '../../components/PrimaryButton';
import { Route } from '../../navigation/Route';

const BoardingPassScreen = () => {
  const route = useRoute<RouteProp<BookingStackParams, 'BoardingPass'>>();
  const { item } = route.params;
  const navigation = useNavigation<NavigationProp<BookingStackParams>>();

  return (
    <>
      <Layout>
        <Header back text="Boarding Pass" />
        <View style={styles.mainContainer}>
          <View style={styles.firstContainer}>
            <Image style={styles.image} source={Images.boardingPass} />
            <Text style={styles.airlineName}>{item.airline}</Text>
          </View>
          <DashedLine />
          <View style={styles.secondContainer}>
            <View style={styles.upperContainer}>
              <NameValue name={item.fromCode} value={item.fromCity} />
              <Image style={styles.plane} source={Images.plane} />
              <NameValue name={item.toCode} value={item.toCity} />
            </View>
            <View style={styles.lowerContainer}>
              <NameValue name="Date" value={item.date} />
              <NameValue name="Departure" value={item.departure} />
            </View>
          </View>
          <DashedLine />
          <View style={styles.thirdContainer}>
            <View style={styles.upperContainer}>
              <NameValue name="Passenger" value={item.passenger as string} />
              <NameValue name="Ticket" value={item.ticket as string} />
              <NameValue name="Class" value={item.class as string} />
              <NameValue name="Seat" value={item.seat as string} />
            </View>
            <Barcode />
          </View>
        </View>
      </Layout>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="Download Ticket"
          onPress={() => {
            navigation.navigate(Route.Confirmation);
          }}
        />
      </View>
    </>
  );
};

export default BoardingPassScreen;
