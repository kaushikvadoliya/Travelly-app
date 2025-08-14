import { TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import styles from './style';
import { color } from '../../utils/color';

type IconType = {
  icon: any;
};

const FacilitieCard = ({ icon }: IconType) => {
  const [click, setClick] = useState(false);

  const iconColor = click ? styles.activeButton : styles.inActiveButton;
  const setColor = click ? color.white : color.secondary;

  return (
    <TouchableOpacity style={iconColor} onPress={() => setClick(!click)}>
      <FontAwesomeIcon icon={icon as IconProp} size={25} color={setColor} />
    </TouchableOpacity>
  );
};

export default FacilitieCard;
