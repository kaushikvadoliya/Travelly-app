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

const TripBooking = () => {
  const navigation = useNavigation<NavigationProp<BookingParams>>();
  const [region, setRegion] = useState('Europe');
  const [location, setLocation] = useState('France');
  const [arrival, setArrival] = useState('Jun 02,2022');
  const [departure, setDeparture] = useState('Jun 12,2022');
  return (
    <Layout>
      <Header text="Trip Booking" back={true} />
      <View style={styles.container}>
        <LargeInputField
          value={region}
          placeholder="Region"
          onChangeText={setRegion}
          fieldName="Region"
        />
        <LargeInputField
          value={location}
          placeholder="Location"
          onChangeText={setLocation}
          fieldName="Location"
        />
        <View style={styles.smallFieldContainer}>
          <SmallInputField
            fieldName="Arival"
            value={arrival}
            onChangeText={setArrival}
            placeholder="Arrival"
          />
          <SmallInputField
            fieldName="Departure"
            value={departure}
            onChangeText={setDeparture}
            placeholder="Departure"
          />
        </View>
      </View>
      <View style={styles.people}>
        <PeopleandChild
          text="Passenger & Laggage"
          iconData={[
            { icon: faUser, person: 2 },
            { icon: faChild, person: 1 },
          ]}
        />
      </View>
      <View style={styles.secondContainer}>
        <ButtonTabs
          data={['Holiday', 'Weekends', 'Honeymoon trip']}
          text="Type"
          defaultvalue="Holiday"
        />
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="Search"
          onPress={() =>
            navigation.navigate(Route.BookingStack, { screen: Route.AllTrips })
          }
        />
      </View>
    </Layout>
  );
};

export default TripBooking;
