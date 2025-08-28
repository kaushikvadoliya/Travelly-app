import React, { useState } from 'react';
import { ScrollView, Text, TouchableOpacity } from 'react-native';
import { View } from 'react-native';
import { color } from '../../utils/color';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faCircle } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import styles from './style';

type SortbyProps = {
  textArray?: string[];
  defaultValue?: string;
};

const Sortby = ({ textArray, defaultValue }: SortbyProps) => {
  const [active, setActive] = useState(defaultValue);
  return (
    <View>
      <Text style={styles.sortText}>Sort By</Text>
      <ScrollView contentContainerStyle={styles.scroll} bounces={false}>
        {textArray?.map(item => (
          <View style={styles.container}>
            <TouchableOpacity
              style={styles.button}
              onPress={() => setActive(item)}
            >
              <FontAwesomeIcon
                icon={faCircle as IconProp}
                size={18}
                color={active === item ? color.darkGreen : color.backgroudcolor}
              />
            </TouchableOpacity>
            <Text style={styles.text}>{item}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default Sortby;
