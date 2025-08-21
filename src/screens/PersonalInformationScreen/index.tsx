import React, { useState } from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { Image, KeyboardAvoidingView, Platform, View } from 'react-native';
import { Images } from '../../utils/Images';
import styles from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { color } from '../../utils/color';
import { faCameraAlt } from '@fortawesome/free-regular-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import LargeInputField from '../../components/largeInputField';
import PrimaryButton from '../../components/PrimaryButton';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { AccountStackParams } from '../../navigation/types';
import en from '../../translations/en';
const PersonalInformationScreen = () => {
  const naviigation = useNavigation<NavigationProp<AccountStackParams>>();
  const [firstName, setFirstName] = useState('Victoria');
  const [lastName, setLastName] = useState('Yoker');
  const [phone, setPhone] = useState('+380 12 345 67 89');
  const [email, setEmail] = useState('victoria.yoker@gmail.com');
  return (
    <>
      <KeyboardAvoidingView
        style={styles.keyboardStyle}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <Layout>
          <Header back text={en.accountScreen.personalInformation} />
          <View style={styles.container}>
            <Image style={styles.image} source={Images.user} />
            <View style={styles.iconContainer}>
              <FontAwesomeIcon
                icon={faCameraAlt as IconProp}
                color={color.black}
                size={26}
              />
            </View>
          </View>
          <View style={styles.detailsContainer}>
            <LargeInputField
              value={firstName}
              onChangeText={setFirstName}
              placeholder={en.signupForm.firstName}
              fieldName={en.signupForm.firstName}
            />
            <LargeInputField
              value={lastName}
              onChangeText={setLastName}
              fieldName={en.signupForm.lastName}
              placeholder={en.signupForm.lastName}
            />
            <LargeInputField
              value={phone}
              fieldName={en.auth.phone}
              onChangeText={setPhone}
              placeholder={en.auth.phone}
            />
            <LargeInputField
              value={email}
              onChangeText={setEmail}
              fieldName={en.auth.email}
              placeholder={en.auth.email}
            />
          </View>
        </Layout>
      </KeyboardAvoidingView>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title={en.personalInformationScreen.savechanges}
          onPress={() => naviigation.goBack()}
        />
      </View>
    </>
  );
};

export default PersonalInformationScreen;
