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
import { useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';

type DataProps = {
  Data: TravelCardItem;
};

const CardItem = ({ Data }: DataProps) => {
  const navigation = useNavigation<any>();
  const [favourite, setFavourite] = useState(false);

  return (
    <Pressable
      onPress={() => navigation.navigate(Route.CulturalParis, { Data })}
    >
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
          <Text style={styles.title}>{Data.location}</Text>
          <Text style={styles.price}>Starting at {Data.price}</Text>
        </View>
      </ImageBackground>
    </Pressable>
  );
};

export default CardItem;
