import React, { useState } from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import LargeInputField from '../../components/largeInputField';
import SmallInputField from '../../components/SmallInputField';
import { View } from 'react-native';
import styles from './style';
import PeopleandChild from '../../components/PeopleandChild';
import ButtonTabs from '../../components/ButtonTabs';
import PrimaryButton from '../../components/PrimaryButton';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';
import { faChild } from '@fortawesome/free-solid-svg-icons';
import { faUser } from '@fortawesome/free-regular-svg-icons';
import { BookingParams } from '../../navigation/types';

const ApartmentBookingScreen = () => {
  const navigation = useNavigation<NavigationProp<BookingParams>>();
  const [location, setLocation] = useState('London');
  const [arrival, setArrival] = useState('Jun 02,2022');
  const [departure, setDeparture] = useState('Jun 12,2022');
  return (
    <Layout notScrolled>
      <Header back text="Apartment Booking" />
      <View style={styles.container}>
        <LargeInputField
          value={location}
          placeholder="Location"
          onChangeText={setLocation}
          fieldName="Location"
        />
        <View style={styles.smallFieldContainer}>
          <SmallInputField
            fieldName="Arrival"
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
        <View style={styles.iconContainer}>
          <PeopleandChild
            text="Resident"
            iconData={[
              { icon: faUser, person: 2 },
              { icon: faChild, person: 1 },
            ]}
          />
        </View>
        <ButtonTabs
          data={['Hotel', 'Hostel', 'Flat', 'House', 'Camp']}
          text="Type"
          defaultvalue="Hotel"
        />
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="Search"
          onPress={() =>
            navigation.navigate(Route.BookingStack, { screen: Route.Hotels })
          }
        />
      </View>
    </Layout>
  );
};

export default ApartmentBookingScreen;
