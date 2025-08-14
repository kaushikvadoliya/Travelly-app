/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import ContinueContainer from '../../components/ContinueContainer';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { Route } from '../../navigation/Route';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import styles from './style';
import { color } from '../../utils/color';
import SelectedSeat from '../../components/SelectedSeat';
import AvailableSeat from '../../components/AvailableSeat';
import BookedSeat from '../../components/BookedSeat';
import { BookinStackParams } from '../../navigation/types';

const arr = new Array(10).fill(0).map((_, i) => i + 1);

const SelectedSeatsScreen = () => {
  const navigation = useNavigation<any>();
  const [select, setSelect] = useState(1);
  const route = useRoute<RouteProp<BookinStackParams, 'SelectedSeats'>>();
  const { item } = route.params;
  return (
    <>
      <Layout notScrolled>
        <Header back text="Select Seats" />
        <View style={styles.mainContainer}>
          <View>
            <Text style={styles.scrollHeader}>Traveller</Text>
            <ScrollView
              horizontal
              contentContainerStyle={styles.scrollviewContainer}
              showsHorizontalScrollIndicator={false}
            >
              {arr.map((item, index) => (
                <TouchableOpacity
                  onPress={() => setSelect(item)}
                  style={select === item ? styles.active : styles.inActive}
                  key={index}
                >
                  <Text style={styles.scrollText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
          <View style={styles.nameContainer}>
            <View style={styles.miniContainer}>
              <Text
                style={{
                  backgroundColor: color.primary,
                  paddingHorizontal: 10,
                  borderRadius: 7,
                  paddingVertical: 4,
                }}
              />
              <Text style={styles.nameText}>Selected</Text>
            </View>
            <View style={styles.miniContainer}>
              <Text
                style={{
                  backgroundColor: color.secondary,
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  borderRadius: 7,
                }}
              />
              <Text style={styles.nameText}>Booked</Text>
            </View>
            <View style={styles.miniContainer}>
              <Text
                style={{
                  backgroundColor: color.lightGreen,
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  borderRadius: 7,
                }}
              />
              <Text style={styles.nameText}>Available</Text>
            </View>
          </View>
          <ScrollView
            contentContainerStyle={styles.seatContainer}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.rowContainer}>
              <View style={styles.twoSeat}>
                <Text style={styles.seriesText}>A</Text>
                <Text style={styles.seriesText}>B</Text>
              </View>
              <Text style={styles.rowText} />
              <View style={styles.twoSeat}>
                <Text style={styles.seriesText}>C</Text>
                <Text style={styles.seriesText}>D</Text>
              </View>
            </View>

            <View style={styles.rowContainer}>
              <View style={styles.twoSeat}>
                <BookedSeat />
                <BookedSeat />
              </View>
              <Text style={styles.rowText}>1</Text>
              <View style={styles.twoSeat}>
                <BookedSeat />
                <AvailableSeat />
              </View>
            </View>

            <View style={styles.rowContainer}>
              <View style={styles.twoSeat}>
                <SelectedSeat />
                <AvailableSeat />
              </View>
              <Text style={styles.rowText}>2</Text>
              <View style={styles.twoSeat}>
                <AvailableSeat />
                <BookedSeat />
              </View>
            </View>

            <View style={styles.rowContainer}>
              <View style={styles.twoSeat}>
                <BookedSeat />
                <AvailableSeat />
              </View>
              <Text style={styles.rowText}>3</Text>
              <View style={styles.twoSeat}>
                <AvailableSeat />
                <AvailableSeat />
              </View>
            </View>

            <View style={styles.rowContainer}>
              <View style={styles.twoSeat}>
                <AvailableSeat />
                <AvailableSeat />
              </View>
              <Text style={styles.rowText}>4</Text>
              <View style={styles.twoSeat}>
                <BookedSeat />
                <AvailableSeat />
              </View>
            </View>

            <View style={styles.rowContainer}>
              <View style={styles.twoSeat}>
                <AvailableSeat />
                <BookedSeat />
              </View>
              <Text style={styles.rowText}>5</Text>
              <View style={styles.twoSeat}>
                <AvailableSeat />
                <AvailableSeat />
              </View>
            </View>

            <View style={styles.rowContainer}>
              <View style={styles.twoSeat}>
                <BookedSeat />
                <BookedSeat />
              </View>
              <Text style={styles.rowText}>6</Text>
              <View style={styles.twoSeat}>
                <BookedSeat />
                <BookedSeat />
              </View>
            </View>

            <View style={styles.rowContainer}>
              <View style={styles.twoSeat}>
                <BookedSeat />
                <SelectedSeat />
              </View>
              <Text style={styles.rowText}>7</Text>
              <View style={styles.twoSeat}>
                <BookedSeat />
                <AvailableSeat />
              </View>
            </View>

            <View style={styles.rowContainer}>
              <View style={styles.twoSeat}>
                <BookedSeat />
                <SelectedSeat />
              </View>
              <Text style={styles.rowText}>8</Text>
              <View style={styles.twoSeat}>
                <SelectedSeat />
                <BookedSeat />
              </View>
            </View>

            <View style={styles.rowContainer}>
              <View style={styles.twoSeat}>
                <BookedSeat />
                <AvailableSeat />
              </View>
              <Text style={styles.rowText}>9</Text>
              <View style={styles.twoSeat}>
                <AvailableSeat />
                <SelectedSeat />
              </View>
            </View>

            <View style={styles.rowContainer}>
              <View style={styles.twoSeat}>
                <BookedSeat />
                <BookedSeat />
              </View>
              <Text style={styles.rowText}>10</Text>
              <View style={styles.twoSeat}>
                <AvailableSeat />
                <AvailableSeat />
              </View>
            </View>
          </ScrollView>
        </View>
      </Layout>
      <ContinueContainer
        firstField="Your Seats"
        secondField="Total rice"
        firstValue="Traveller 1 / Seat 2A"
        secondValue={item.price}
        onPress={() => navigation.navigate(Route.BoardingPass, { item })}
      />
    </>
  );
};

export default SelectedSeatsScreen;
