import { View } from 'react-native';
import React, { useState } from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import LargeInputField from '../../components/largeInputField';
import styles from './style';
import Slider from '../../components/Slider';
import SmallInputField from '../../components/SmallInputField';
import Sortby from '../../components/SortBy';
import ResetDoneButton from '../../components/ResetDoneButton';

const EventsFiltersScreen = () => {
  const [location, setLocation] = useState('Astoria Park');
  const [from, setFrom] = useState('$50');
  const [to, setTo] = useState('$250');
  return (
    <>
      <Layout>
        <Header back text="Filters" />
        <View style={styles.firstContainer}>
          <LargeInputField
            placeholder="Location"
            fieldName="Location"
            onChangeText={text => setLocation(text)}
            value={location}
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
        <View style={styles.sortByContainer}>
          <Sortby
            textArray={['Price', 'Category', 'Location']}
            defaultValue="Price"
          />
        </View>
      </Layout>
      <View style={styles.butttonContainer}>
        <ResetDoneButton />
      </View>
    </>
  );
};

export default EventsFiltersScreen;
