/* eslint-disable @typescript-eslint/no-shadow */
import React, { useState } from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { Text, TouchableOpacity, View } from 'react-native';
import { Images } from '../../utils/Images';
import styles from './style';
import { Image } from 'react-native';
import LargeInputField from '../../components/largeInputField';
import SmallInputField from '../../components/SmallInputField';
import DashedLine from '../../components/DashedLine';
import PrimaryButton from '../../components/PrimaryButton';
import {
  NavigationProp,
  RouteProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import { Route } from '../../navigation/Route';
import { BookingStackParams } from '../../navigation/types';
type imageType = {
  id: number;
  url: any;
};

const imageArray: imageType[] = [
  {
    id: 1,
    url: Images.visa,
  },
  {
    id: 2,
    url: Images.masterCard,
  },
  {
    id: 3,
    url: Images.payapl,
  },
];

const PaymentScreen = () => {
  const [active, setActive] = useState(Images.masterCard);
  const navigation = useNavigation<NavigationProp<BookingStackParams>>();
  const route = useRoute<RouteProp<BookingStackParams, 'ParticularEvent'>>();
  const { item } = route.params;
  const [card, setCard] = useState('8585 9595 7575 6565');
  const [date, setDate] = useState('08/24');
  const [cvv, setCvv] = useState('000');
  return (
    <>
      <Layout>
        <Header back text="Payment" />
        <View style={styles.images}>
          {imageArray.map(item => (
            <TouchableOpacity
              key={item.id}
              onPress={() => setActive(item.url)}
              style={active === item.url ? styles.active : styles.inActive}
            >
              <Image style={styles.image} source={item.url} />
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.container}>
          <LargeInputField
            value={card}
            onChangeText={setCard}
            placeholder="Card Number"
            fieldName="Card Number"
          />
          <View style={styles.smallFieldContainer}>
            <SmallInputField
              fieldName="Date"
              value={date}
              onChangeText={setDate}
              placeholder="Date"
            />
            <SmallInputField
              fieldName="Cvv"
              value={cvv}
              onChangeText={setCvv}
              placeholder="Cvv"
            />
          </View>
        </View>
        <View style={styles.secondContainer}>
          <View style={styles.upeerContainer}>
            <View style={styles.textcontainer}>
              <Text style={styles.nameText}>Ticket Price</Text>
              <Text style={styles.valueText}>${item.price}</Text>
            </View>
            <View style={styles.textcontainer}>
              <Text style={styles.nameText}>Fare Tax</Text>
              <Text style={styles.valueText}>${item.taxe}</Text>
            </View>
          </View>
          <DashedLine />
          <View style={styles.lowerContainer}>
            <Text style={styles.nameText}>Total amount</Text>
            <Text style={styles.valueText}>${item.price + item.taxe}</Text>
          </View>
        </View>
      </Layout>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="Pay Ticket"
          onPress={() => navigation.navigate(Route.EventTicket, { item })}
        />
      </View>
    </>
  );
};

export default PaymentScreen;
