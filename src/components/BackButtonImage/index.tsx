import { TouchableOpacity } from 'react-native';
import React from 'react';
import styles from './style';
import { useNavigation } from '@react-navigation/native';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faChevronLeft } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { color } from '../../utils/color';

const BackButton = () => {
  const navigation = useNavigation<any>();

  const backScreen = () => {
    navigation.goBack();
  };
  return (
    <TouchableOpacity style={styles.backButton} onPress={backScreen}>
      <FontAwesomeIcon
        style={styles.back}
        icon={faChevronLeft as IconProp}
        size={25}
        color={color.black}
      />
    </TouchableOpacity>
  );
};

export default BackButton;
