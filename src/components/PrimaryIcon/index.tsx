import { TouchableOpacity } from 'react-native';
import React from 'react';
import styles from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { color } from '../../utils/color';

type IconProps = {
  icon: any;
  onPress?: () => void;
};

const PrimaryIcon = ({ icon, onPress }: IconProps) => {
  return (
    <TouchableOpacity style={styles.buttonContainer} onPress={onPress}>
      <FontAwesomeIcon icon={icon} size={26} color={color.white} />
    </TouchableOpacity>
  );
};

export default PrimaryIcon;
