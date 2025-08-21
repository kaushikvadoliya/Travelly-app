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
import en from '../../translations/en';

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
      <Header back text={en.eventBookingScreen.header} />
      <View style={styles.container}>
        <LargeInputField
          fieldName={en.eventBookingScreen.city}
          placeholder={en.eventBookingScreen.city}
          value={city}
          onChangeText={setCity}
        />
        <LargeInputField
          fieldName={en.common.date}
          placeholder={en.common.date}
          value={date}
          onChangeText={setDate}
        />
      </View>
      <View style={styles.secondContainer}>
        <FacilitiesIcon
          iconArray={dataArray}
          text={en.eventBookingScreen.categories}
          onChange={items => setSelected(items)}
        />
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title={en.common.search}
          onPress={() =>
            navigation.navigate(Route.BookingStack, {
              screen: Route.Events,
              params: { selectedEvent, length: selectedEvent.length },
            })
          }
        />
      </View>
    </Layout>
  );
};

export default EventBookingScreen;
