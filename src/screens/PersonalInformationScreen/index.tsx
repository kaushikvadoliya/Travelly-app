import React, { useState } from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { Image, View } from 'react-native';
import { Images } from '../../utils/Images';
import styles from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { color } from '../../utils/color';
import { faCameraAlt } from '@fortawesome/free-regular-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import LargeInputField from '../../components/largeInputField';
import PrimaryButton from '../../components/PrimaryButton';
import { useNavigation } from '@react-navigation/native';
const PersonalInformationScreen = () => {
  const naviigation = useNavigation<any>();
  const [firstName, setFirstName] = useState('Victoria');
  const [lastName, setLastName] = useState('Yoker');
  const [phone, setPhone] = useState('+380 12 345 67 89');
  const [email, setEmail] = useState('victoria.yoker@gmail.com');
  return (
    <>
      <Layout notScrolled>
        <Header back text="Personal Information" />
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
            placeholder="First Name"
            fieldName="First Name"
          />
          <LargeInputField
            value={lastName}
            onChangeText={setLastName}
            fieldName="Last Name"
            placeholder="Last Name"
          />
          <LargeInputField
            value={phone}
            fieldName="Phone"
            onChangeText={setPhone}
            placeholder="Phone"
          />
          <LargeInputField
            value={email}
            onChangeText={setEmail}
            fieldName="Email"
            placeholder="Email"
          />
        </View>
      </Layout>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="Save Changes"
          onPress={() => naviigation.goBack()}
        />
      </View>
    </>
  );
};

export default PersonalInformationScreen;
