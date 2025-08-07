import React, { useState } from 'react';
import { View, Text } from 'react-native';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import { color } from '../../utils/color';
import styles from './style';

type SliderProps = {
  text: string;
};

const Slider = ({ text }: SliderProps) => {
  const [range, setRange] = useState([300, 1000]);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{text}</Text>

      <MultiSlider
        values={range}
        min={0}
        max={2000}
        step={10}
        onValuesChange={setRange}
        selectedStyle={{ backgroundColor: color.secondary }}
        unselectedStyle={{ backgroundColor: '#B2DFDB' }}
        markerStyle={styles.marker}
        sliderLength={370}
      />
    </View>
  );
};

export default Slider;
