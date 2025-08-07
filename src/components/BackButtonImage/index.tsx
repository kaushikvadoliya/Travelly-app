import { Image, TouchableOpacity } from 'react-native';
import React from 'react';
import styles from './style';
import { Icon } from '../../utils/Icons';
import { useNavigation } from '@react-navigation/native';

const BackButton = () => {
  const navigation = useNavigation<any>();

  const backScreen = () => {
    navigation.goBack();
  };
  return (
    <TouchableOpacity style={styles.backButton} onPress={backScreen}>
      <Image style={styles.back} source={Icon.leftarrow} />
    </TouchableOpacity>
  );
};

export default BackButton;
