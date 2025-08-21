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
import en from '../../translations/en';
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
        <Header back text={en.paymentScreen.header} />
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
            placeholder={en.paymentScreen.cardNumber}
            fieldName={en.paymentScreen.cardNumber}
          />
          <View style={styles.smallFieldContainer}>
            <SmallInputField
              fieldName={en.common.date}
              value={date}
              onChangeText={setDate}
              placeholder={en.common.date}
            />
            <SmallInputField
              fieldName={en.paymentScreen.cvv}
              value={cvv}
              onChangeText={setCvv}
              placeholder={en.paymentScreen.cvv}
            />
          </View>
        </View>
        <View style={styles.secondContainer}>
          <View style={styles.upeerContainer}>
            <View style={styles.textcontainer}>
              <Text style={styles.nameText}>
                {en.paymentScreen.ticketPrice}
              </Text>
              <Text style={styles.valueText}>${item.price}</Text>
            </View>
            <View style={styles.textcontainer}>
              <Text style={styles.nameText}>{en.paymentScreen.fareTax}</Text>
              <Text style={styles.valueText}>${item.taxe}</Text>
            </View>
          </View>
          <DashedLine />
          <View style={styles.lowerContainer}>
            <Text style={styles.nameText}>{en.paymentScreen.totalAmount}</Text>
            <Text style={styles.valueText}>${item.price + item.taxe}</Text>
          </View>
        </View>
      </Layout>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title={en.paymentScreen.payTicket}
          onPress={() => navigation.navigate(Route.EventTicket, { item })}
        />
      </View>
    </>
  );
};

export default PaymentScreen;
