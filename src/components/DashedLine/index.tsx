import { StyleProp, View, ViewStyle } from 'react-native';
import React from 'react';
import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

type DashedProps = {
  style?: StyleProp<ViewStyle>;
};

const DashedLine = ({ style }: DashedProps) => {
  return <View style={[style, styles.dashed]} />;
};

export default DashedLine;

const styles = StyleSheet.create({
  dashed: {
    borderWidth: 1,
    borderStyle: 'dashed',
    marginHorizontal: 16,
    borderColor: color.black,
  },
});
