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
import en from '../../translations/en';

const ApartmentBookingScreen = () => {
  const navigation = useNavigation<NavigationProp<BookingParams>>();

  const [location, setLocation] = useState('London');
  const [arrival, setArrival] = useState(en.common.arrivalTime);
  const [departure, setDeparture] = useState(en.common.departureTime);

  return (
    <Layout notScrolled>
      <Header back text={en.apartmentBookingScreen.header} />
      <View style={styles.container}>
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
        <View style={styles.iconContainer}>
          <PeopleandChild
            text={en.apartmentBookingScreen.resident}
            iconData={[
              { icon: faUser, person: 2 },
              { icon: faChild, person: 1 },
            ]}
          />
        </View>
        <ButtonTabs
          data={en.apartmentBookingScreen.options}
          text={en.common.type}
          defaultvalue={en.apartmentBookingScreen.defaultValue}
        />
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title={en.common.search}
          onPress={() =>
            navigation.navigate(Route.BookingStack, { screen: Route.Hotels })
          }
        />
      </View>
    </Layout>
  );
};

export default ApartmentBookingScreen;
