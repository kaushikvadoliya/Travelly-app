import { Text, View } from 'react-native';
import React from 'react';
import PrimaryButton from '../PrimaryButton';
import styles from './style';
import en from '../../translations/en';

type PriceType = {
  price?: number;
  text?: string;
  onPress?: () => void;
};

const BookingPrice = ({ price, text, onPress }: PriceType) => {
  return (
    <View style={styles.container}>
      <View style={styles.priceContainer}>
        <Text style={styles.price}>${price}</Text>
        {text && <Text style={styles.text}>/{text}</Text>}
      </View>
      <View style={styles.button}>
        <PrimaryButton title={en.common.booking} onPress={onPress} />
      </View>
    </View>
  );
};

export default BookingPrice;
