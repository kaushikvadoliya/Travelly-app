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
import { BookinStackParams } from '../../navigation/types';

const FilterScreen = () => {
  const route = useRoute<RouteProp<BookinStackParams, 'Filters'>>();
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
        <View
          style={isTrip ? styles.sliderContainer : { paddingHorizontal: 16 }}
        >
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
          <FacilitiesIcon
            text="Facilities"
            iconArray={[
              faMugHot,
              faUtensils,
              faWifi,
              faSnowflake,
              faCartShopping,
              faSprayCanSparkles,
            ]}
          />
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
