import React, { useState } from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import LargeInputField from '../../components/largeInputField';
import { Alert, Image, View } from 'react-native';
import styles from './style';
import SmallInputField from '../../components/SmallInputField';
import PrimaryButton from '../../components/PrimaryButton';
import { Images } from '../../utils/Images';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { AccountStackParams } from '../../navigation/types';

const AddCardScreen = () => {
  const [cardNumber, setCardNumber] = useState('');
  const [date, setDate] = useState('');
  const [cvv, setCvv] = useState('');
  const navigation = useNavigation<NavigationProp<AccountStackParams>>();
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
                    textContentType="dateTime"
                    fieldName="Card Number"
                    value={cardNumber}
                    onChangeText={setCardNumber}
                    placeholder="Card Number"
                    maxLength={12}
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
                maxLength={12}
              />
            )}
          </View>
          <View style={styles.secondContainer}>
            <SmallInputField
              placeholder="Expiry Date"
              fieldName="Expiry Date"
              maxLength={4}
              value={date}
              onChangeText={setDate}
            />
            <SmallInputField
              placeholder="CVV"
              fieldName="CVV"
              maxLength={3}
              value={cvv}
              onChangeText={setCvv}
            />
          </View>
        </View>
      </Layout>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="Save"
          variant={
            cardNumber.length > 11 && date.length > 3 && cvv.length > 2
              ? 'primary'
              : 'inActive'
          }
          onPress={() => {
            cardNumber && date && cvv
              ? navigation.goBack()
              : Alert.alert('enter the all field');
          }}
        />
      </View>
    </>
  );
};

export default AddCardScreen;
