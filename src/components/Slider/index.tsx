import React, { useState } from 'react';
import { View, Text, Platform } from 'react-native';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import { color } from '../../utils/color';
import styles from './style';

type SliderProps = {
  text: string;
};

const Slider = ({ text }: SliderProps) => {
  const [range, setRange] = useState([250, 1700]);

  return (
    <View>
      <Text style={styles.label}>{text}</Text>

      <MultiSlider
        values={range}
        min={0}
        max={2000}
        step={10}
        onValuesChange={setRange}
        selectedStyle={{ backgroundColor: color.secondary }}
        unselectedStyle={{ backgroundColor: color.lightGreen }}
        markerStyle={styles.marker}
        sliderLength={Platform.OS === 'ios' ? 370 : 410}
      />
    </View>
  );
};

export default Slider;
