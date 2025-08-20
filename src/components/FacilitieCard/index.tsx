import { TouchableOpacity } from 'react-native';
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import styles from './style';
import { color } from '../../utils/color';
import { IconProp } from '@fortawesome/fontawesome-svg-core';

type IconType = {
  icon: any;
  select?: boolean;
  onPress?: () => void;
};

const FacilitieCard = ({ icon, select, onPress }: IconType) => {
  const iconColor = select ? styles.activeButton : styles.inActiveButton;
  const setColor = select ? color.white : color.secondary;

  return (
    <TouchableOpacity style={iconColor} onPress={onPress}>
      <FontAwesomeIcon icon={icon as IconProp} size={25} color={setColor} />
    </TouchableOpacity>
  );
};

export default FacilitieCard;
