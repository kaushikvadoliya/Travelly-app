import { Image, Text, View } from 'react-native';
import React from 'react';
import styles from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';

type CardProps = {
  cardType?: string;
  userName?: string;
  cardNumber?: string;
  color?: any;
  logo?: any;
  addCard?: boolean;
};

const PaymentCard = ({
  cardNumber,
  cardType,
  color,
  userName,
  logo,
  addCard,
}: CardProps) => {
  return (
    <>
      {!addCard && (
        <View style={[styles.card, { backgroundColor: color }]}>
          <View style={styles.upperContainer}>
            <Text style={styles.cardText}>{cardType}</Text>
            <Image source={logo} style={styles.logo} />
          </View>
          <View style={styles.lowerContainer}>
            <Text style={styles.cardText}>{userName}</Text>
            <Text style={styles.number}>{cardNumber}</Text>
          </View>
        </View>
      )}
      {addCard && (
        <View
          style={[styles.addCard, { borderRadius: 20, borderColor: color }]}
        >
          <FontAwesomeIcon icon={faPlus as IconProp} size={40} color={color} />
        </View>
      )}
    </>
  );
};

export default PaymentCard;
