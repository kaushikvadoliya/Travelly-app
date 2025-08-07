import React from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import LargeInputField from '../../components/largeInputField';
import SmallInputField from '../../components/SmallInputField';
import { View } from 'react-native';
import styles from './style';
import PeopleandChild from '../../components/PeopleandChild';
import ButtonTabs from '../../components/ButtonTabs';
import PrimaryButton from '../../components/PrimaryButton';
import { useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';

const ApartmentBookingScreen = () => {
  const navigation = useNavigation<any>();
  return (
    <Layout>
      <Header back text="Apartment Booking" />
      <View style={styles.container}>
        <LargeInputField fieldName="Location" inputValue="London" />
        <SmallInputField
          firstField="Arrival"
          secondField="Departure"
          firstInput="Jun 02,2022"
          secondnput="Jun 12,2022"
        />
        <View style={styles.iconContainer}>
          <PeopleandChild text="Resident" />
        </View>
        <ButtonTabs
          data={['Hotel', 'Hostel', 'Flat', 'House', 'Camp']}
          text="Type"
        />
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="Search"
          onPress={() => navigation.navigate(Route.Hotels)}
        />
      </View>
    </Layout>
  );
};

export default ApartmentBookingScreen;
