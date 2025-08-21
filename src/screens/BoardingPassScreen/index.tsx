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
import en from '../../translations/en';

const BoardingPassScreen = () => {
  const route = useRoute<RouteProp<BookingStackParams, 'BoardingPass'>>();
  const { item } = route.params;
  const navigation = useNavigation<NavigationProp<BookingStackParams>>();

  return (
    <>
      <Layout>
        <Header back text={en.boardingPassScreen.header} />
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
              <NameValue name={en.common.date} value={item.date} />
              <NameValue name={en.common.departure} value={item.departure} />
            </View>
          </View>
          <DashedLine />
          <View style={styles.thirdContainer}>
            <View style={styles.upperContainer}>
              <NameValue
                name={en.boardingPassScreen.passenger}
                value={item.passenger as string}
              />
              <NameValue
                name={en.boardingPassScreen.ticket}
                value={item.ticket as string}
              />
              <NameValue
                name={en.boardingPassScreen.class}
                value={item.class as string}
              />
              <NameValue
                name={en.boardingPassScreen.seat}
                value={item.seat as string}
              />
            </View>
            <Barcode />
          </View>
        </View>
      </Layout>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title={en.boardingPassScreen.button}
          onPress={() => {
            navigation.navigate(Route.Confirmation);
          }}
        />
      </View>
    </>
  );
};

export default BoardingPassScreen;
