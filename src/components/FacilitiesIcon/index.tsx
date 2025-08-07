import { View } from 'react-native';
import React from 'react';
import { Text } from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import FacilitieCard from '../FacilitieCard';
import styles from './style';

type FacilitieType = {
  text: string;
  iconArray?: any[];
};

const FacilitiesIcon = ({ text, iconArray }: FacilitieType) => {
  return (
    <View>
      <Text style={styles.text}>{text}</Text>
      <FlatList
        data={iconArray}
        renderItem={({ item }) => <FacilitieCard icon={item} />}
        horizontal
        contentContainerStyle={{ gap: 15 }}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

export default FacilitiesIcon;
