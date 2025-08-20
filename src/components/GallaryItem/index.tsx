import React from 'react';
import { Image } from 'react-native';
import { StyleSheet } from 'react-native';

type GalleryItemProp = {
  image: string;
};

const GalleryItem = ({ image }: GalleryItemProp) => {
  return <Image style={styles.image} source={{ uri: image }} />;
};

export default GalleryItem;

const styles = StyleSheet.create({
  image: {
    height: 120,
    width: '33%',
    borderRadius: 20,
    paddingHorizontal: 5,
  },
});
