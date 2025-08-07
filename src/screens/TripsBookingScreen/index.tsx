import React from 'react';
import Layout from '../../components/Layout';
import styles from './style';
import { Image, Text, View } from 'react-native';
import { Images } from '../../utils/Images';
import Header from '../../components/Header';
import { RouteProp, useRoute } from '@react-navigation/native';
import { BookinStackParams } from '../../navigation/types';
import Barcode from '../../components/Barcode';
import PrimaryButton from '../../components/PrimaryButton';
import { useToast } from 'react-native-toast-notifications';

const TripsBookingScreen = () => {
  const route = useRoute<RouteProp<BookinStackParams, 'TripsBooking'>>();
  const { Data } = route.params;
  const toast = useToast();

  const Download = () => {
    toast.show('Booking is Download', {
      type: 'success',
      placement: 'bottom',
      duration: 2000,
      animationType: 'slide-in',
      style: {
        marginBottom: 130,
      },
    });
  };

  return (
    <>
      <Layout>
        <Header back text="Booking" />
        <View style={styles.mainContainer}>
          <View style={styles.container}>
            <Image style={styles.image} source={Images.paris} />
            <Text style={styles.text}>{Data.title}</Text>
          </View>
          <View style={styles.dashed} />
          <View style={styles.barcodeContainer}>
            <View style={styles.detailsContainer}>
              <Text style={styles.heading}>Date</Text>
              <Text style={styles.date}>{Data.date}</Text>
              <Text style={styles.heading}>Place</Text>
              <Text style={styles.date}>{Data.location}</Text>
            </View>
            <Barcode />
          </View>
        </View>
      </Layout>
      <View style={styles.buttonContainer}>
        <PrimaryButton title="Download booking" onPress={() => Download()} />
      </View>
    </>
  );
};

export default TripsBookingScreen;
