import { Image, Text, View } from 'react-native';
import React from 'react';
import styles from './style';
import PrimaryButton from '../../PrimaryButton';
import { Images } from '../../../utils/Images';
import en from '../../../translations/en';

export type SwiperProps = {
  swiperRef: React.RefObject<any>;
};

const Swiper1 = ({ swiperRef }: SwiperProps) => {
  const nextPage = () => {
    swiperRef.current?.scrollBy(1);
  };

  return (
    <>
      <View style={styles.conatiner}>
        <Image style={styles.image} source={Images.swiper1} />
        <Text style={styles.text}>{en.splash.text}</Text>
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton title={en.common.next} onPress={nextPage} />
      </View>
    </>
  );
};

export default Swiper1;
