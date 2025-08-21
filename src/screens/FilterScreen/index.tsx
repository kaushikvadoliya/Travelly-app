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
import en from '../../translations/en';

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
  const [arrival, setArrival] = useState(en.common.arrivalTime);
  const [departure, setDeparture] = useState(en.common.departureTime);
  const [from, setFrom] = useState('$50');
  const [to, setTo] = useState('$250');

  return (
    <>
      <Layout>
        <Header back text={en.common.filters} />
        <View style={!isTrip ? styles.tripContainer : styles.container}>
          <LargeInputField
            value={arrival}
            onChangeText={setArrival}
            fieldName={en.common.arrival}
            placeholder={en.common.arrival}
          />
          <LargeInputField
            value={departure}
            onChangeText={setDeparture}
            fieldName={en.common.departure}
            placeholder={en.common.departure}
          />
        </View>
        {isTrip && (
          <View style={styles.place}>
            <LargeInputField
              value={place}
              onChangeText={setPlace}
              placeholder={en.common.place}
              fieldName={en.common.place}
            />
          </View>
        )}
        <View style={isTrip ? styles.sliderContainer : styles.slider}>
          <Slider text={en.common.price} />
        </View>
        <View style={styles.smallFiled}>
          <View style={styles.smallFieldContainer}>
            <SmallInputField
              fieldName={en.common.from}
              value={from}
              onChangeText={setFrom}
              placeholder={en.common.from}
            />
            <SmallInputField
              fieldName={en.common.to}
              value={to}
              onChangeText={setTo}
              placeholder={en.common.to}
            />
          </View>
        </View>
        <View style={styles.iconContainer}>
          <FacilitiesIcon text={en.common.facilities} iconArray={dataArray} />
        </View>
        <View style={styles.sortbyContainer}>
          <Sortby
            textArray={en.filterScreen.sortBy}
            defaultValue={en.common.price}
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
