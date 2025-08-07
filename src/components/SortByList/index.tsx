import { View, Text, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { color } from '../../utils/color';
import { faCircle } from '@fortawesome/free-solid-svg-icons';
import styles from './style';

type ListType = {
  list: string;
};

const SortByList = ({ list }: ListType) => {
  const [active, setActive] = useState(false);
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.button}
        onPress={() => setActive(!active)}
      >
        <FontAwesomeIcon
          icon={faCircle as IconProp}
          size={18}
          color={active ? color.darkGreen : color.backgroudcolor}
        />
      </TouchableOpacity>
      <Text style={styles.text}>{list}</Text>
    </View>
  );
};

export default SortByList;
