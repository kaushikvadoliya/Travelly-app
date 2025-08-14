import { Image, View } from 'react-native';
import React from 'react';
import styles from './style';
import PrimaryButton from '../../PrimaryButton';
import { Images } from '../../../utils/Images';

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
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton title="Next" onPress={nextPage} />
      </View>
    </>
  );
};

export default Swiper1;
