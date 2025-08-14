import { Image } from 'react-native';
import React, { useEffect } from 'react';
import styles from './style';
import { useNavigation } from '@react-navigation/native';
// import { Route } from '../../navigation/Route'

const SplashScreen = () => {
  const navigatin = useNavigation<any>();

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
