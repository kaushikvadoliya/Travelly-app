/* eslint-disable react-native/no-inline-styles */
import { FlatList, ScrollView, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { Text } from 'react-native';
import styles from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { color } from '../../utils/color';
import FacilitieCard from '../FacilitieCard';
import { Category } from '../../screens/EventBookingScreen/data';
import { IconProp } from '@fortawesome/fontawesome-svg-core';

type FacilitieType = {
  text: string;
  iconArray: Category[];
  isTransport?: boolean;
  defaultvalue?: number;
  onChange?: (value: string[]) => void;
};

const FacilitiesIcon = ({
  text,
  iconArray,
  defaultvalue,
  isTransport,
  onChange,
}: FacilitieType) => {
  const [click, setClick] = useState(defaultvalue);
  const [selectedItems, setSelectedItems] = useState(iconArray);
  const toggle = (id: number) => {
    const update = selectedItems.map(item =>
      item.id === id ? { ...item, selected: !item.selected } : item,
    );
    setSelectedItems(update);

    const selectedIds = update
      .filter(item => item.selected && item.id !== undefined)
      .map(item => item.name as string);
    onChange?.(selectedIds);
  };

  return (
    <>
      <View>
        <Text style={isTransport ? styles.dark : styles.text}>{text}</Text>
        {!isTransport && (
          <FlatList
            data={selectedItems}
            renderItem={({ item }) => (
              <FacilitieCard
                icon={item.icon}
                select={item.selected as boolean}
                onPress={() => toggle(item.id as number)}
              />
            )}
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
            {iconArray.map(item => (
              <TouchableOpacity
                key={item.id}
                style={
                  click === item.id
                    ? styles.activeButton
                    : styles.inActiveButton
                }
                onPress={() => {
                  setClick(item.id);
                }}
              >
                <FontAwesomeIcon
                  icon={item.icon as IconProp}
                  size={25}
                  color={click === item.id ? color.white : color.secondary}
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
