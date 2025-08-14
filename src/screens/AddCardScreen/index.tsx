import React, { useState } from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import LargeInputField from '../../components/largeInputField';
import { Alert, Image, View } from 'react-native';
import styles from './style';
import SmallInputField from '../../components/SmallInputField';
import PrimaryButton from '../../components/PrimaryButton';
import { Images } from '../../utils/Images';
import { useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';

const AddCardScreen = () => {
  const [cardNumber, setCardNumber] = useState('');
  const [date, setDate] = useState('');
  const [cvv, setCvv] = useState('');
  const navigation = useNavigation<any>();
  return (
    <>
      <Layout>
        <Header back text="Add Card" />
        <View style={styles.mainContainer}>
          <View style={styles.firstContainer}>
            {cardNumber && (
              <>
                <Image style={styles.image} source={Images.visa} />
                <View style={styles.inputwidth}>
                  <LargeInputField
                    fieldName="Card Number"
                    value={cardNumber}
                    onChangeText={setCardNumber}
                    placeholder="Card Number"
                  />
                </View>
              </>
            )}
            {!cardNumber && (
              <LargeInputField
                fieldName="Card Number"
                value={cardNumber}
                onChangeText={setCardNumber}
                placeholder="Card Number"
              />
            )}
          </View>
          <View style={styles.secondContainer}>
            <SmallInputField
              placeholder="Expiry Date"
              fieldName="Expiry Date"
              value={date}
              onChangeText={setDate}
            />
            <SmallInputField
              placeholder="CVV"
              fieldName="CVV"
              value={cvv}
              onChangeText={setCvv}
            />
          </View>
        </View>
      </Layout>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="Save"
          variant={cardNumber || date || cvv ? 'primary' : 'inActive'}
          onPress={() => {
            cardNumber && date && cvv
              ? navigation.navigate(Route.PaymentandCards)
              : Alert.alert('enter the all field');
          }}
        />
      </View>
    </>
  );
};

export default AddCardScreen;
