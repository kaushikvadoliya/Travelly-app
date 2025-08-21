import { Image, Text, View } from 'react-native';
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
import styles from './style';
import Stars from '../../components/Stars';
import ButtonTabs from '../../components/ButtonTabs';
import PeopleandChild from '../../components/PeopleandChild';
import { faBed } from '@fortawesome/free-solid-svg-icons/faBed';
import ContinueContainer from '../../components/ContinueContainer';
import { Route } from '../../navigation/Route';
import en from '../../translations/en';

const BookingRoomScrren = () => {
  const route = useRoute<RouteProp<BookingStackParams, 'BookingRoom'>>();
  const { item } = route.params;
  const navigation = useNavigation<NavigationProp<BookingStackParams>>();
  return (
    <>
      <Layout>
        <Header back text={en.bookingRoomScreen.title} />
        <View style={styles.container}>
          <Image style={styles.image} source={{ uri: item.image }} />
          <View style={styles.titleContainer}>
            <Text style={styles.title}>{item.title}</Text>
            <View style={styles.starLocationContainer}>
              <Text style={styles.location}>{item.location}</Text>
              <Stars />
            </View>
          </View>
          <View style={styles.categoryContainer}>
            <ButtonTabs
              text={en.bookingRoomScreen.roomCategory}
              data={en.bookingRoomScreen.options}
              defaultvalue={en.bookingRoomScreen.defaultValue}
            />
          </View>
          <PeopleandChild
            text={en.bookingRoomScreen.countBed}
            iconData={[{ icon: faBed, person: 2 }]}
          />
          <Text style={styles.countOfNights}>
            {en.bookingRoomScreen.firstField}
          </Text>
        </View>
      </Layout>
      <ContinueContainer
        firstField={en.bookingRoomScreen.firstField}
        secondField={en.bookingRoomScreen.secondField}
        firstValue={en.bookingRoomScreen.firstValue}
        secondValue={en.bookingRoomScreen.secondValue}
        onPress={() => navigation.navigate(Route.HotelBooking, { item })}
      />
    </>
  );
};

export default BookingRoomScrren;
