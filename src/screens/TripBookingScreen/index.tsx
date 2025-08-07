import React from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import LargeInputField from '../../components/largeInputField';
import { View } from 'react-native';
import styles from './style';
import SmallInputField from '../../components/SmallInputField';
import PeopleandChild from '../../components/PeopleandChild';
import ButtonTabs from '../../components/ButtonTabs';
import PrimaryButton from '../../components/PrimaryButton';
import { useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';

const TripBooking = () => {
  const navigation = useNavigation<any>();
  return (
    <Layout>
      <Header text="Trip Booking" back={true} />
      <View style={styles.container}>
        <LargeInputField fieldName="Region" inputValue="Europe" />
        <LargeInputField fieldName="Location" inputValue="France" />
        <SmallInputField
          firstField="Arival"
          firstInput="JUN 02,2022"
          secondField="Departure"
          secondnput="JUN 12,2022"
        />
      </View>
      <View style={styles.people}>
        <PeopleandChild text="Passenger & Laggage" />
      </View>
      <View style={styles.secondContainer}>
        <ButtonTabs
          data={['Holiay', 'Weekends', 'Honeymoon trip']}
          text="Type"
        />
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="Search"
          onPress={() => navigation.navigate(Route.AllTrips)}
        />
      </View>
    </Layout>
  );
};

export default TripBooking;
