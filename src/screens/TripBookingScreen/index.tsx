import React, { useState } from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import LargeInputField from '../../components/largeInputField';
import { View } from 'react-native';
import styles from './style';
import SmallInputField from '../../components/SmallInputField';
import PeopleandChild from '../../components/PeopleandChild';
import ButtonTabs from '../../components/ButtonTabs';
import PrimaryButton from '../../components/PrimaryButton';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';
import { faUser } from '@fortawesome/free-regular-svg-icons';
import { faChild } from '@fortawesome/free-solid-svg-icons';
import { BookingParams } from '../../navigation/types';
import en from '../../translations/en';

const TripBooking = () => {
  const navigation = useNavigation<NavigationProp<BookingParams>>();
  const [region, setRegion] = useState('Europe');
  const [location, setLocation] = useState('France');
  const [arrival, setArrival] = useState(en.common.arrivalTime);
  const [departure, setDeparture] = useState(en.common.departureTime);

  return (
    <Layout>
      <Header text={en.tripBookingScreen.header} back={true} />

      <View style={styles.firstContainer}>
        <LargeInputField
          value={region}
          placeholder={en.tripBookingScreen.region}
          onChangeText={setRegion}
          fieldName={en.tripBookingScreen.region}
        />
        <LargeInputField
          value={location}
          placeholder={en.common.location}
          onChangeText={setLocation}
          fieldName={en.common.location}
        />
        <View style={styles.smallFieldContainer}>
          <SmallInputField
            fieldName={en.common.arrival}
            value={arrival}
            onChangeText={setArrival}
            placeholder={en.common.arrival}
          />
          <SmallInputField
            fieldName={en.common.departure}
            value={departure}
            onChangeText={setDeparture}
            placeholder={en.common.departure}
          />
        </View>
      </View>

      <View style={styles.people}>
        <PeopleandChild
          text={en.common.passengerLuggage}
          iconData={[
            { icon: faUser, person: 2 },
            { icon: faChild, person: 1 },
          ]}
        />
      </View>

      <View style={styles.secondContainer}>
        <ButtonTabs
          data={en.tripBookingScreen.buttonTabs}
          text={en.common.type}
          defaultvalue={en.tripBookingScreen.buttonTabs[0]}
        />
      </View>

      <View style={styles.buttonContainer}>
        <PrimaryButton
          title={en.common.search}
          onPress={() =>
            navigation.navigate(Route.BookingStack, { screen: Route.AllTrips })
          }
        />
      </View>
    </Layout>
  );
};

export default TripBooking;
