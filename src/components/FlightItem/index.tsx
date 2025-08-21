import { Image, Pressable, View } from 'react-native';
import React from 'react';
import { FlightTicket } from '../../types/data';
import NameValue from '../NameValue';
import styles from './style';
import DashedLine from '../DashedLine';
import { Images } from '../../utils/Images';
import en from '../../translations/en';

type Props = {
  flight: FlightTicket;
  onPress?: () => void;
};

const FlightItem = ({ flight, onPress }: Props) => {
  return (
    <Pressable
      onPress={() => {
        if (onPress) {
          onPress();
        }
      }}
    >
      <View style={styles.firstContainer}>
        <NameValue name={flight.fromCode} value={flight.fromCity} />
        <Image source={Images.plane} style={styles.image} />
        <NameValue name={flight.toCity} value={flight.toCity} />
      </View>
      <DashedLine />
      <View style={styles.secondContainer}>
        <NameValue name={en.common.date} value={flight.date} />
        <NameValue name={en.common.departure} value={flight.departure} />
        <NameValue name={en.common.price} value={flight.price} />
        <NameValue name={en.common.number} value={flight.number} />
      </View>
    </Pressable>
  );
};

export default FlightItem;
