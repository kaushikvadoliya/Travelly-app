import React from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { Images } from '../../utils/Images';
import styles from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import {
  faCreditCard,
  faHeart,
  faUser,
} from '@fortawesome/free-regular-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import {
  faGear,
  faHistory,
  faRightFromBracket,
} from '@fortawesome/free-solid-svg-icons';
import { color } from '../../utils/color';
import PrimaryButton from '../../components/PrimaryButton';
import { useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';
import en from '../../translations/en';
const AccountScreen = () => {
  const navigation = useNavigation<any>();
  return (
    <>
      <Layout>
        <Header text={en.accountScreen.header} withoutBack />
        <View style={styles.mainContainer}>
          <View style={styles.container}>
            <Image style={styles.image} source={Images.user} />
            <Text style={styles.name}>{en.common.userName}</Text>
          </View>
          <View style={styles.optionsContainer}>
            <TouchableOpacity
              style={styles.rowContainer}
              onPress={() => navigation.navigate(Route.PersonalInformation)}
            >
              <FontAwesomeIcon
                icon={faUser as IconProp}
                size={22}
                color={color.primary}
              />
              <Text style={styles.text}>
                {en.accountScreen.personalInformation}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.rowContainer}
              onPress={() => navigation.navigate(Route.PaymentandCards)}
            >
              <FontAwesomeIcon
                icon={faCreditCard as IconProp}
                size={22}
                color={color.primary}
              />
              <Text style={styles.text}>
                {en.accountScreen.paymentAndCards}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.rowContainer}
              onPress={() => navigation.navigate(Route.Saved)}
            >
              <FontAwesomeIcon
                icon={faHeart as IconProp}
                size={22}
                color={color.primary}
              />
              <Text style={styles.text}>{en.accountScreen.saved}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.rowContainer}
              onPress={() => navigation.navigate(Route.BookingHistory)}
            >
              <FontAwesomeIcon
                icon={faHistory as IconProp}
                size={22}
                color={color.primary}
              />
              <Text style={styles.text}>{en.accountScreen.bookingHistory}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.rowContainer}
              onPress={() => navigation.navigate(Route.SettingPage)}
            >
              <FontAwesomeIcon
                icon={faGear as IconProp}
                size={22}
                color={color.primary}
              />
              <Text style={styles.text}>{en.accountScreen.setting}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Layout>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title={en.accountScreen.endSession}
          variant="destructive"
          icon={faRightFromBracket}
          onPress={() =>
            navigation.replace(Route.AuthStack, { screen: Route.Welcome })
          }
        />
      </View>
    </>
  );
};

export default AccountScreen;
