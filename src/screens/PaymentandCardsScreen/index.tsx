import React from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import PaymentCard from '../../components/PaymentCard';
import { TouchableOpacity, View } from 'react-native';
import styles from './style';
import { color } from '../../utils/color';
import { Images } from '../../utils/Images';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';
import { AccountStackParams } from '../../navigation/types';

const PaymentandCardsScreen = () => {
  const navigation = useNavigation<NavigationProp<AccountStackParams>>();
  return (
    <Layout>
      <Header back text="Payment and Cards" />
      <View style={styles.mainContainer}>
        <View style={styles.container}>
          <PaymentCard
            userName="Victoria Yoker"
            color={color.visaColor}
            cardNumber={'5142 2344 2343 2344'}
            logo={Images.visaLogo}
            cardType="Credit"
          />
          <PaymentCard
            userName="Victoria Yoker"
            color={color.masterCardColor}
            cardNumber={'3242 2764 7556 3455'}
            logo={Images.masterCard}
            cardType="Credit"
          />
        </View>
        <View style={styles.container}>
          <PaymentCard
            userName="Victoria Yoker"
            color={color.paypalCard}
            cardNumber={'0988 2434 6546 2345'}
            logo={Images.payapl}
            cardType="Debit"
          />
          <TouchableOpacity
            style={styles.buttonStyle}
            onPress={() => navigation.navigate(Route.AddCard)}
          >
            <PaymentCard color={color.darkGreen} addCard />
          </TouchableOpacity>
        </View>
      </View>
    </Layout>
  );
};

export default PaymentandCardsScreen;
