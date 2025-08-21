import {
  Text,
  ImageBackground,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import React, { useState } from 'react';
import { TravelCardItem } from '../../types/data';
import styles from './style';
import { View } from 'react-native';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faHeart, faStar } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { color } from '../../utils/color';
import en from '../../translations/en';

type DataProps = {
  Data: TravelCardItem;
  verticle?: boolean;
  onPress?: () => void;
};

const CardItem = ({ Data, verticle, onPress }: DataProps) => {
  const [favourite, setFavourite] = useState(false);

  return (
    <Pressable
      style={verticle ? styles.mainContainer : undefined}
      onPress={() => {
        if (onPress) onPress();
      }}
    >
      <ImageBackground
        style={!verticle ? styles.image : styles.verticleScrollImage}
        borderRadius={20}
        source={{ uri: Data.image }}
      >
        <View style={styles.iconContainer}>
          <TouchableOpacity
            onPress={() => setFavourite(!favourite)}
            style={styles.heartContainer}
          >
            {!favourite && (
              <FontAwesomeIcon icon={faHeart as IconProp} color={color.grey} />
            )}
            {favourite && (
              <FontAwesomeIcon icon={faHeart as IconProp} color={color.red} />
            )}
          </TouchableOpacity>
          <View style={styles.ratingContainer}>
            <FontAwesomeIcon icon={faStar as IconProp} color={color.primary} />
            <Text style={styles.rating}>{Data.rating}</Text>
          </View>
        </View>
        <View style={styles.container}>
          <Text style={styles.title}>{Data.title}</Text>
          <Text style={styles.title}>{Data.location}</Text>
          <Text style={styles.price}>
            {en.common.startingat}
            {Data.price}
          </Text>
        </View>
      </ImageBackground>
    </Pressable>
  );
};

export default CardItem;
