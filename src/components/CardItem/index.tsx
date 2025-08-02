import { Text, ImageBackground, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { TravelCardItem } from '../../types/data';
import styles from './style';
import { View } from 'react-native';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faHeart, faStar } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';

type DataProps = {
  Data: TravelCardItem;
};

const CardItem = ({ Data }: DataProps) => {
  const [favourite, setFavourite] = useState(false);

  return (
    <ImageBackground
      style={styles.image}
      borderRadius={20}
      source={{ uri: Data.image }}
    >
      <View style={styles.iconContainer}>
        <TouchableOpacity
          onPress={() => setFavourite(!favourite)}
          style={styles.heartContainer}
        >
          {!favourite && (
            <FontAwesomeIcon icon={faHeart as IconProp} color="grey" />
          )}
          {favourite && (
            <FontAwesomeIcon icon={faHeart as IconProp} color="red" />
          )}
        </TouchableOpacity>
        <View style={styles.ratingContainer}>
          <FontAwesomeIcon icon={faStar as IconProp} color="#fea36b" />
          <Text style={styles.rating}>{Data.rating}</Text>
        </View>
      </View>
      <View style={styles.container}>
        <Text style={styles.title}>{Data.title}</Text>
        <Text style={styles.price}>Starting at {Data.price}</Text>
      </View>
    </ImageBackground>
  );
};

export default CardItem;
