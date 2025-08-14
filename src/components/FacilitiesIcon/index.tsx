import { FlatList, ScrollView, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { Text } from 'react-native';
import styles from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { color } from '../../utils/color';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import FacilitieCard from '../FacilitieCard';

type FacilitieType = {
  text: string;
  iconArray: any[];
  isTransport?: boolean;
  defaultvalue?: any;
};

const FacilitiesIcon = ({
  text,
  iconArray,
  defaultvalue,
  isTransport,
}: FacilitieType) => {
  const [click, setClick] = useState(defaultvalue);
  return (
    <>
      <View>
        <Text style={isTransport ? styles.dark : styles.text}>{text}</Text>
        {!isTransport && (
          <FlatList
            data={iconArray}
            renderItem={({ item }) => <FacilitieCard icon={item} />}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 17 }}
            horizontal
          />
        )}
        {isTransport && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 17 }}
          >
            {iconArray.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={
                  click === item ? styles.activeButton : styles.inActiveButton
                }
                onPress={() => {
                  setClick(item);
                }}
              >
                <FontAwesomeIcon
                  icon={item as IconProp}
                  size={25}
                  color={click === item ? color.white : color.secondary}
                />
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}
      </View>
    </>
  );
};

export default FacilitiesIcon;
