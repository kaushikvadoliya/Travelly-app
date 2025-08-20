import { Image } from 'react-native';
import React, { useEffect } from 'react';
import styles from './style';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { MainStackParams } from '../../navigation/types';

const SplashScreen = () => {
  const navigatin = useNavigation<NavigationProp<MainStackParams>>();

  useEffect(() => {
    setTimeout(() => {
      navigatin.navigate('AuthStack');
    }, 2000);
  });

  return (
    <Image
      style={styles.conatiner}
      source={require('../../assets/splash.png')}
    />
  );
};

export default SplashScreen;
