import { View, Text, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import styles from './style';
import { color } from '../../utils/color';

type DropDownProps = {
  title?: string;
  description?: string;
};

const DropDown = ({ title, description }: DropDownProps) => {
  const [open, setOpen] = useState(false);
  return (
    <View>
      <View style={styles.container}>
        <Text style={styles.title}>{title}</Text>
        <TouchableOpacity onPress={() => setOpen(!open)}>
          {open ? (
            <FontAwesomeIcon
              icon={faChevronUp as IconProp}
              size={22}
              color={color.darkGreen}
            />
          ) : (
            <FontAwesomeIcon
              icon={faChevronDown as IconProp}
              size={22}
              color={color.darkGreen}
            />
          )}
        </TouchableOpacity>
      </View>
      {open && <Text style={styles.text}>{description}</Text>}
    </View>
  );
};

export default DropDown;
