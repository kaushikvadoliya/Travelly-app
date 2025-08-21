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
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';
import { BookingParams } from '../../navigation/types';
import { color } from '../../utils/color';
import en from '../../translations/en';

export type Category = {
  id?: number;
  name?: string;
  icon?: any;
  selected?: boolean;
};

export const dataArray: Category[] = [
  { id: 1, name: 'Food', icon: faPlane, selected: false },
  { id: 2, name: 'Sports', icon: faShip, selected: false },
  { id: 3, name: 'Books', icon: faTrain, selected: false },
  { id: 4, name: 'Music', icon: faBus, selected: false },
];

const TransportBookingScreen = () => {
  const navigation = useNavigation<NavigationProp<BookingParams>>();
  const [from, setfrom] = useState('New York (NYC)');
  const [to, setTo] = useState('London (LDN)');
  const [arrival, setArrival] = useState(en.common.arrivalTime);
  const [departure, setDeparture] = useState(en.common.departureTime);

  const toggle = () => {
    setTo(from);
    setfrom(to);
  };

  return (
    <Layout>
      <Header back text={en.transportBooking.title} />
      <View style={styles.mainContainer}>
        <View style={styles.firstContainer}>
          <LargeInputField
            value={from}
            placeholder={en.common.from}
            onChangeText={setfrom}
            fieldName={en.common.from}
          />
          <LargeInputField
            value={to}
            placeholder={en.common.to}
            fieldName={en.common.to}
            onChangeText={setTo}
          />
        </View>
        <View style={styles.secondContainer}>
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
        <TouchableOpacity style={styles.icon} onPress={toggle}>
          <FontAwesomeIcon
            icon={faUpDown as IconProp}
            size={20}
            color={color.white}
          />
        </TouchableOpacity>
        <View style={styles.thirdContainer}>
          <PeopleandChild
            text={en.common.passengerLuggage}
            iconData={[
              { icon: faUser, person: 1 },
              { icon: faChild },
              { icon: faDog },
              { icon: faLuggageCart },
            ]}
          />
        </View>
        <ButtonTabs
          text={en.transportBooking.label}
          data={en.transportBooking.options}
          defaultvalue={en.transportBooking.defaultValue}
        />
        <View style={styles.fourthContainer}>
          <FacilitiesIcon
            text={en.common.transport}
            iconArray={dataArray}
            defaultvalue={1}
            isTransport
          />
        </View>
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title={en.common.search}
          onPress={() =>
            navigation.navigate(Route.BookingStack, {
              screen: Route.Flights,
            })
          }
        />
      </View>
    </Layout>
  );
};

export default TransportBookingScreen;
