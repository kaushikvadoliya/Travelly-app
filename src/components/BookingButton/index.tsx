import { Image, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import styles from './style';
import { View } from 'react-native';
import { ImageSourcePropType } from 'react-native';
import DashedLine from '../DashedLine';
type ImageType = {
  image: ImageSourcePropType;
  text: string;
  onPress?: () => void;
};

const BookingButton = ({ image, text, onPress }: ImageType) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <Image style={styles.image} source={image} />
      <DashedLine />
      <View style={styles.container}>
        <Text style={styles.text}>{text}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default BookingButton;
