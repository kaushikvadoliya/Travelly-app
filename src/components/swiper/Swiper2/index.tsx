import { Image, View } from 'react-native';
import React from 'react';
import styles from './style';
import PrimaryButton from '../../PrimaryButton';
import { SwiperProps } from '../Swiper1';
import { Images } from '../../../utils/Images';

const Swiper2 = ({ swiperRef }: SwiperProps) => {
  const nextPage = () => {
    swiperRef.current?.scrollBy(2);
  };

  return (
    <>
      <View style={styles.conatiner}>
        <Image style={styles.image} source={Images.swiper2} />
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton title="Next" onPress={nextPage} />
      </View>
    </>
  );
};

export default Swiper2;
