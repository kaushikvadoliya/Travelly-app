import { Image, View } from 'react-native';
import React from 'react';
import styles from './style';
import PrimaryButton from '../../PrimaryButton';
import { SwiperProps } from '../Swiper1';
import { Images } from '../../../utils/Images';
import { Text } from 'react-native-gesture-handler';
import en from '../../../translations/en';

const Swiper2 = ({ swiperRef }: SwiperProps) => {
  const nextPage = () => {
    swiperRef.current?.scrollBy(2);
  };

  return (
    <>
      <View style={styles.conatiner}>
        <Image style={styles.image} source={Images.swiper2} />
        <Text style={styles.text}>{en.splash.text}</Text>
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton title={en.common.next} onPress={nextPage} />
      </View>
    </>
  );
};

export default Swiper2;
