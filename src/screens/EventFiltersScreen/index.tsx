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
import en from '../../translations/en';

const EventsFiltersScreen = () => {
  const [location, setLocation] = useState('Astoria Park');
  const [from, setFrom] = useState('$50');
  const [to, setTo] = useState('$250');
  return (
    <>
      <Layout>
        <Header back text={en.common.filters} />
        <View style={styles.firstContainer}>
          <LargeInputField
            placeholder={en.common.location}
            fieldName={en.common.location}
            onChangeText={text => setLocation(text)}
            value={location}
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
        <View style={styles.sortByContainer}>
          <Sortby
            textArray={en.eventsfilter.options}
            defaultValue={en.common.price}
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
