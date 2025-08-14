import { Image } from 'react-native';
import React from 'react';
import styles from './style';
import PrimaryButton from '../../PrimaryButton';
import { useNavigation } from '@react-navigation/native';
import { Images } from '../../../utils/Images';
import { View } from 'react-native';
import { Route } from '../../../navigation/Route';

const Swiper3 = () => {
  const navigation = useNavigation<any>();

  const welcomePage = () => {
    navigation.navigate(Route.Welcome);
  };

  return (
    <>
      <View style={styles.conatiner}>
        <Image style={styles.image} source={Images.swiper3} />
      </View>
      <View style={styles.buttonContainer}>
        <PrimaryButton title="Next" onPress={welcomePage} />
      </View>
    </>
  );
};

export default Swiper3;
