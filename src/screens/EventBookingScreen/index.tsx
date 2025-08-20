import React, { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { View } from 'react-native';
import LargeInputField from '../../components/largeInputField';
import styles from './style';
import FacilitiesIcon from '../../components/FacilitiesIcon';
import { dataArray } from './data';
import PrimaryButton from '../../components/PrimaryButton';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';
import { Event, events } from '../../types/data';
import { BookingParams, BookingStackParams } from '../../navigation/types';

const EventBookingScreen = () => {
  const navigation =
    useNavigation<NavigationProp<BookingParams & BookingStackParams>>();
  const [selected, setSelected] = useState<string[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<Event[]>([]);
  console.log(selected);
  const [city, setCity] = useState<string>('New York');
  const [date, setDate] = useState<string>('Jun 05,2022');

  useEffect(() => {
    if (selected.length > 0) {
      const data = events.filter(item => selected.includes(item.category));
      setSelectedEvent(data);
    } else {
      setSelectedEvent(events);
    }
  }, [selected]);

  return (
    <Layout notScrolled>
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
          iconArray={dataArray}
          text="Categories"
          onChange={items => setSelected(items)}
        />
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="Search"
          onPress={() =>
            navigation.navigate(Route.BookingStack, {
              screen: Route.Events,
              params: { selectedEvent },
            })
          }
        />
      </View>
    </Layout>
  );
};

export default EventBookingScreen;
