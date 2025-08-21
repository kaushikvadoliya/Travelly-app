import React from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { Image, Text, View } from 'react-native';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { color } from '../../utils/color';
import styles from './style';
import { Images } from '../../utils/Images';
import PrimaryButton from '../../components/PrimaryButton';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';
import { BookingStackParams } from '../../navigation/types';
import en from '../../translations/en';

const ConfirmationScreeen = () => {
  const navigation = useNavigation<any | NavigationProp<BookingStackParams>>();
  return (
    <>
      <Layout notScrolled>
        <Header back text={en.confirmationScreen.title} />
        <View style={styles.mainContainer}>
          <View style={styles.iconContainer}>
            <FontAwesomeIcon
              icon={faCheck as IconProp}
              size={70}
              color={color.white}
            />
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.doneText}>{en.common.done}</Text>
            <View style={styles.innerContainer}>
              <Text style={styles.text}>
                {en.confirmationScreen.yourTicket}
              </Text>
            </View>
          </View>
          <Image style={styles.image} source={Images.ticket} />
        </View>
      </Layout>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title={en.confirmationScreen.returntoHome}
          onPress={() => {
            navigation.replace(Route.AppStack);
          }}
        />
      </View>
    </>
  );
};

export default ConfirmationScreeen;
