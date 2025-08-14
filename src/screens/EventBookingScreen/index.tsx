import React, { useState } from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { View } from 'react-native';
import LargeInputField from '../../components/largeInputField';
import styles from './style';
import FacilitiesIcon from '../../components/FacilitiesIcon';
import {
  faBook,
  faFootball,
  faMusic,
  faPizzaSlice,
} from '@fortawesome/free-solid-svg-icons';
import { faPalette } from '@fortawesome/free-solid-svg-icons/faPalette';
import PrimaryButton from '../../components/PrimaryButton';
import { useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';

const EventBookingScreen = () => {
  const navigation = useNavigation<any>();

  const [city, setCity] = useState('New York');
  const [date, setDate] = useState('Jun 05,2022');
  return (
    <Layout>
      <Header back text="Event Booking" />
      <View style={styles.container}>
        <LargeInputField
          fieldName="City"
          placeholder="City"
          value={city}
          onChangeText={setCity}
        />
        <LargeInputField
          fieldName="Date"
          placeholder="Date"
          value={date}
          onChangeText={setDate}
        />
      </View>
      <View style={styles.secondContainer}>
        <FacilitiesIcon
          iconArray={[faPizzaSlice, faFootball, faBook, faMusic, faPalette]}
          text="Categories"
        />
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="Search"
          onPress={() => navigation.navigate(Route.Events)}
        />
      </View>
    </Layout>
  );
};

export default EventBookingScreen;
