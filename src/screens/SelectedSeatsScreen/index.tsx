import React, { useState } from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import ContinueContainer from '../../components/ContinueContainer';
import {
  NavigationProp,
  RouteProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import { Route } from '../../navigation/Route';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import styles from './style';
import SelectedSeat from '../../components/SelectedSeat';
import AvailableSeat from '../../components/AvailableSeat';
import BookedSeat from '../../components/BookedSeat';
import { BookingStackParams } from '../../navigation/types';
import { en } from '../../translations/en';

const arr = new Array(10).fill(0).map((_, i) => i + 1);

const SelectedSeatsScreen = () => {
  const navigation = useNavigation<NavigationProp<BookingStackParams>>();
  const [select, setSelect] = useState(1);
  const route = useRoute<RouteProp<BookingStackParams, 'SelectedSeats'>>();
  const { item } = route.params;
  return (
    <>
      <Layout notScrolled>
        <Header back text={en.selectSeatScreen.header} />
        <View style={styles.mainContainer}>
          <View>
            <Text style={styles.scrollHeader}>
              {en.selectSeatScreen.traveller}
            </Text>
            <ScrollView
              horizontal
              contentContainerStyle={styles.scrollviewContainer}
              showsHorizontalScrollIndicator={false}
            >
              {arr.map((Item, index) => (
                <TouchableOpacity
                  onPress={() => setSelect(Item)}
                  style={select === Item ? styles.active : styles.inActive}
                  key={index}
                >
                  <Text style={styles.scrollText}>{Item}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
          <View style={styles.nameContainer}>
            <View style={styles.miniContainer}>
              <Text style={styles.selected} />
              <Text style={styles.nameText}>
                {en.selectSeatScreen.selected}
              </Text>
            </View>
            <View style={styles.miniContainer}>
              <Text style={styles.booked} />
              <Text style={styles.nameText}>{en.selectSeatScreen.booked}</Text>
            </View>
            <View style={styles.miniContainer}>
              <Text style={styles.available} />
              <Text style={styles.nameText}>
                {en.selectSeatScreen.available}
              </Text>
            </View>
          </View>
          <ScrollView
            bounces={false}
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
                <AvailableSeat />
              </View>
              <Text style={styles.rowText}>6</Text>
              <View style={styles.twoSeat}>
                <AvailableSeat />
                <BookedSeat />
              </View>
            </View>

            <View style={styles.rowContainer}>
              <View style={styles.twoSeat}>
                <AvailableSeat />
                <BookedSeat />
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
                <AvailableSeat />
              </View>
              <Text style={styles.rowText}>8</Text>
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
              <Text style={styles.rowText}>9</Text>
              <View style={styles.twoSeat}>
                <AvailableSeat />
                <BookedSeat />
              </View>
            </View>

            <View style={styles.rowContainer}>
              <View style={styles.twoSeat}>
                <AvailableSeat />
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
        firstField={en.selectSeatScreen.firstField}
        secondField={en.selectSeatScreen.secondField}
        firstValue={en.selectSeatScreen.firstvalue}
        secondValue={item.price}
        onPress={() => navigation.navigate(Route.BoardingPass, { item })}
      />
    </>
  );
};

export default SelectedSeatsScreen;
