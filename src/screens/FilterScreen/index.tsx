import React from 'react';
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

const FilterScreen = () => {
  return (
    <>
      <Layout>
        <Header back text="Filters" />
        <View style={styles.container}>
          <LargeInputField fieldName="Arrival" inputValue="Jun 02,2022" />
          <LargeInputField fieldName="Diparture" inputValue="Jun 12,2022" />
        </View>
        <View style={styles.place}>
          <LargeInputField fieldName="Place" inputValue="Paris" />
        </View>
        <View style={styles.sliderContainer}>
          <Slider text="Price" />
        </View>
        <View style={styles.smallFiled}>
          <SmallInputField
            firstField="from"
            secondField="to"
            firstInput="$50"
            secondnput="$250"
          />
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
            textArray={[
              'Arrival Time',
              'Departure Time',
              'Price',
              'Category',
              'Location',
            ]}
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
