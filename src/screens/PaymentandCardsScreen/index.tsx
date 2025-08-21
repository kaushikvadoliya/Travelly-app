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
import en from '../../translations/en';

const PaymentandCardsScreen = () => {
  const navigation = useNavigation<NavigationProp<AccountStackParams>>();
  return (
    <Layout>
      <Header back text={en.paymentandCardScreen.header} />
      <View style={styles.mainContainer}>
        <View style={styles.container}>
          <PaymentCard
            userName={en.common.userName}
            color={color.visaColor}
            cardNumber={en.paymentandCardScreen.cardNumber}
            logo={Images.visaLogo}
            cardType={en.paymentandCardScreen.crdit}
          />
          <PaymentCard
            userName={en.common.userName}
            color={color.masterCardColor}
            cardNumber={en.paymentandCardScreen.cardNumber}
            logo={Images.masterCard}
            cardType={en.paymentandCardScreen.crdit}
          />
        </View>
        <View style={styles.container}>
          <PaymentCard
            userName={en.common.userName}
            color={color.paypalCard}
            cardNumber={en.paymentandCardScreen.cardNumber}
            logo={Images.payapl}
            cardType={en.paymentandCardScreen.debit}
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
