import React, { useState } from 'react';
import Layout from '../../components/Layout';
import LargeInputField from '../../components/largeInputField';
import Header from '../../components/Header';
import { View } from 'react-native';
import styles from './style';
import Slider from '../../components/Slider';
import SmallInputField from '../../components/SmallInputField';
import FacilitiesIcon from '../../components/FacilitiesIcon';
import {
  faCartShopping,
  faMugHot,
  faSnowflake,
  faSprayCanSparkles,
  faUtensils,
  faWifi,
} from '@fortawesome/free-solid-svg-icons';
import Sortby from '../../components/SortBy';
import ResetDoneButton from '../../components/ResetDoneButton';
import { RouteProp, useRoute } from '@react-navigation/native';
import { BookingStackParams } from '../../navigation/types';
import { Category } from '../TransportBookingScrren';

export const dataArray: Category[] = [
  { id: 1, icon: faCartShopping, name: 'Shopping', selected: false },
  { id: 2, icon: faMugHot, name: 'Coffee', selected: true },
  { id: 3, icon: faSnowflake, name: 'AC/Cold', selected: true },
  { id: 4, icon: faSprayCanSparkles, name: 'Cleaning', selected: false },
  { id: 5, icon: faUtensils, name: 'Food', selected: false },
  { id: 6, icon: faWifi, name: 'Wi-Fi', selected: false },
];

const FilterScreen = () => {
  const route = useRoute<RouteProp<BookingStackParams, 'Filters'>>();
  const { isTrip } = route.params;
  const [place, setPlace] = useState('Paris');
  const [arrival, setArrival] = useState('Jun 02,2022');
  const [departure, setDeparture] = useState('Jun 12,2022');
  const [from, setFrom] = useState('$50');
  const [to, setTo] = useState('$250');

  return (
    <>
      <Layout>
        <Header back text="Filters" />
        <View style={!isTrip ? styles.tripContainer : styles.container}>
          <LargeInputField
            value={arrival}
            onChangeText={setArrival}
            fieldName="Arrival"
            placeholder="Arrival"
          />
          <LargeInputField
            value={departure}
            onChangeText={setDeparture}
            fieldName="Diparture"
            placeholder="Departure"
          />
        </View>
        {isTrip && (
          <View style={styles.place}>
            <LargeInputField
              value={place}
              onChangeText={setPlace}
              placeholder="Place"
              fieldName="Place"
            />
          </View>
        )}
        <View style={isTrip ? styles.sliderContainer : styles.slider}>
          <Slider text="Price" />
        </View>
        <View style={styles.smallFiled}>
          <View style={styles.smallFieldContainer}>
            <SmallInputField
              fieldName="From"
              value={from}
              onChangeText={setFrom}
              placeholder="From"
            />
            <SmallInputField
              fieldName="To"
              value={to}
              onChangeText={setTo}
              placeholder="To"
            />
          </View>
        </View>
        <View style={styles.iconContainer}>
          <FacilitiesIcon text="Facilities" iconArray={dataArray} />
        </View>
        <View style={styles.sortbyContainer}>
          <Sortby
            textArray={['Price', 'Rating', 'LowestFare']}
            defaultValue="Price"
          />
        </View>
      </Layout>
      <View style={styles.buttonContainer}>
        <ResetDoneButton />
      </View>
    </>
  );
};

export default FilterScreen;
