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
import en from '../../translations/en';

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
        <Header back text={en.transportFilterScreen.header} />
        <View style={styles.mainContainer}>
          <View style={styles.firstContainer}>
            <ButtonTabs
              text={en.common.departure}
              dark
              data={en.transportFilterScreen.departureoptions}
              defaultvalue={en.transportFilterScreen.departuredefault}
            />
            <ButtonTabs
              text={en.common.arrival}
              dark
              data={en.transportFilterScreen.arrivaloptions}
              defaultvalue={en.transportFilterScreen.arrivaldefault}
            />
          </View>
          <View style={styles.sliderContainer}>
            <Slider text={en.common.price} />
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
          <View style={styles.secondContainer}>
            <FacilitiesIcon iconArray={dataArray} text={en.common.facilities} />
            <Sortby
              textArray={en.transportFilterScreen.options}
              defaultValue={en.transportFilterScreen.default}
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
