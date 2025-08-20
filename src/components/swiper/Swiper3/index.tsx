import { Image, Text } from 'react-native';
import React from 'react';
import styles from './style';
import PrimaryButton from '../../PrimaryButton';
import { useNavigation } from '@react-navigation/native';
import { Images } from '../../../utils/Images';
import { View } from 'react-native';
import { Route } from '../../../navigation/Route';
import en from '../../../translations/en';

const Swiper3 = () => {
  const navigation = useNavigation<any>();

  const welcomePage = () => {
    navigation.navigate(Route.Welcome);
  };

  return (
    <>
      <View style={styles.conatiner}>
        <Image style={styles.image} source={Images.swiper3} />
        <Text style={styles.text}>{en.splash.text}</Text>
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton title={en.common.next} onPress={welcomePage} />
      </View>
    </>
  );
};

export default Swiper3;
