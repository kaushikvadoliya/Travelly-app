import React, { useState } from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { TouchableOpacity, View } from 'react-native';
import styles from './style';
import LargeInputField from '../../components/largeInputField';
import SmallInputField from '../../components/SmallInputField';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import {
  faBus,
  faDog,
  faLuggageCart,
  faPlane,
  faShip,
  faTrain,
  faUpDown,
} from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import PeopleandChild from '../../components/PeopleandChild';
import { faUser } from '@fortawesome/free-regular-svg-icons';
import { faChild } from '@fortawesome/free-solid-svg-icons/faChild';
import ButtonTabs from '../../components/ButtonTabs';
import FacilitiesIcon from '../../components/FacilitiesIcon';
import PrimaryButton from '../../components/PrimaryButton';
import { useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';

const TransportBookingScreen = () => {
  const navigation = useNavigation<any>();
  const [from, setfrom] = useState('New York (NYC)');
  const [to, setTo] = useState('London (LDN))');
  const [arrival, setArrival] = useState('Jun 02,2022');
  const [departure, setDeparture] = useState('Jun 12,2022');

  return (
    <Layout>
      <Header back text="Transport Booking" />
      <View style={styles.mainContainer}>
        <View style={styles.firstContainer}>
          <LargeInputField
            value={from}
            placeholder="From"
            onChangeText={setfrom}
            fieldName="From"
          />
          <LargeInputField
            value={to}
            placeholder="To"
            fieldName="To"
            onChangeText={setTo}
          />
        </View>
        <View style={styles.secondContainer}>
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
        </View>
        <TouchableOpacity style={styles.icon}>
          <FontAwesomeIcon
            icon={faUpDown as IconProp}
            size={20}
            color="white"
          />
        </TouchableOpacity>
        <View style={styles.thirdContainer}>
          <PeopleandChild
            text="Passenger & Luggage"
            iconData={[
              { icon: faUser, person: 1 },
              { icon: faChild },
              { icon: faDog },
              { icon: faLuggageCart },
            ]}
          />
        </View>
        <ButtonTabs
          text="Class"
          data={['Economy', 'Bussiness']}
          defaultvalue="Bussiness"
        />
        <View style={styles.fourthContainer}>
          <FacilitiesIcon
            text="Transport"
            iconArray={[faPlane, faShip, faTrain, faBus]}
            defaultvalue={faPlane}
            isTransport
          />
        </View>
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="Search"
          onPress={() => navigation.navigate(Route.Flights)}
        />
      </View>
    </Layout>
  );
};

export default TransportBookingScreen;
