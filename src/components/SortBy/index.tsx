/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { Text } from 'react-native';
import SortByList from '../SortByList';
import { View } from 'react-native';

type SortbyProps = {
  textArray?: string[];
};

const Sortby = ({ textArray }: SortbyProps) => {
  return (
    <View>
      <Text style={{ fontSize: 15, fontWeight: '600', marginBottom: 17 }}>
        Sort By
      </Text>
      <View style={{ rowGap: 10 }}>
        {textArray?.map(item => (
          <SortByList list={item} />
        ))}
      </View>
    </View>
  );
};

export default Sortby;
