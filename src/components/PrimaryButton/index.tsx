import { Text, TouchableOpacity } from 'react-native';
import React from 'react';
import styles from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { color } from '../../utils/color';

type Variant = 'primary' | 'secondary' | 'inActive' | 'destructive';

type ButtonProps = {
  title: string;
  onPress?: () => void;
  variant?: Variant;
  icon?: any;
};

const PrimaryButton = ({
  title,
  onPress,
  variant = 'primary',
  icon,
}: ButtonProps) => {
  const getTextStyle = () => {
    switch (variant) {
      case 'primary': {
        return styles.primaryText;
      }
      case 'secondary': {
        return styles.secondaryText;
      }
      case 'inActive': {
        return styles.inActiveText;
      }
      case 'destructive': {
        return styles.destructiveText;
      }
      default: {
        return null;
      }
    }
  };
  return (
    <TouchableOpacity
      style={[styles.baseStyle, styles[variant]]}
      onPress={onPress}
    >
      {icon && <FontAwesomeIcon icon={icon} size={20} color={color.red} />}
      <Text style={[styles.buttonText, getTextStyle()]}>{title}</Text>
    </TouchableOpacity>
  );
};

export default PrimaryButton;
