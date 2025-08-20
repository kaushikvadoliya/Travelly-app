import React, { useState } from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { View } from 'react-native';
import ButtonTabs from '../../components/ButtonTabs';
import styles from './stylee';
import Slider from '../../components/Slider';
import SmallInputField from '../../components/SmallInputField';
import FacilitiesIcon from '../../components/FacilitiesIcon';
import {
  faMugHot,
  faSnowflake,
  faUtensils,
  faWifi,
} from '@fortawesome/free-solid-svg-icons';
import Sortby from '../../components/SortBy';
import ResetDoneButton from '../../components/ResetDoneButton';
import { Category } from '../TransportBookingScrren';

export const dataArray: Category[] = [
  { id: 1, icon: faMugHot, name: 'Coffee', selected: false },
  { id: 2, icon: faUtensils, name: 'Food', selected: true },
  { id: 3, icon: faWifi, name: 'Wi-Fi', selected: true },
  { id: 4, icon: faSnowflake, name: 'AC/Cold', selected: false },
];

const TransportFiltersScreen = () => {
  const [from, setFrom] = useState('$50');
  const [to, setTo] = useState('$250');
  return (
    <>
      <Layout>
        <Header back text="Filters" />
        <View style={styles.mainContainer}>
          <View style={styles.firstContainer}>
            <ButtonTabs
              text="Departure"
              dark
              data={['12AM - 06AM', '06AM - 12PM', '12PM - 06PM']}
              defaultvalue="06AM - 12PM"
            />
            <ButtonTabs
              text="Arrival"
              dark
              data={['12AM - 06AM', '06AM - 12PM', '12PM - 06PM']}
              defaultvalue="12AM - 06AM"
            />
          </View>
          <View style={styles.sliderContainer}>
            <Slider text="Price" />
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
          <View style={styles.secondContainer}>
            <FacilitiesIcon iconArray={dataArray} text="Facilities" />
            <Sortby
              textArray={['Arrival Time', 'Departure Time', 'Price', 'Rating']}
              defaultValue="Price"
            />
          </View>
        </View>
      </Layout>
      <View style={styles.buttonContainer}>
        <ResetDoneButton />
      </View>
    </>
  );
};

export default TransportFiltersScreen;
