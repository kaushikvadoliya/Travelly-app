import { View, Text, Pressable, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { Event } from '../../types/data';
import { ImageBackground } from 'react-native';
import styles from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import {
  faBook,
  faFootball,
  faHeart,
  faMusic,
  faPalette,
  faPizzaSlice,
} from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { color } from '../../utils/color';

type EventType = {
  event: Event;
  onPress?: () => void;
};

const EventCard = ({ event, onPress }: EventType) => {
  const [favourite, setFavourite] = useState(false);
  return (
    <Pressable
      style={styles.container}
      onPress={() => {
        if (onPress) onPress();
      }}
    >
      <ImageBackground
        borderRadius={20}
        style={styles.image}
        source={{ uri: event.image }}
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
          <View style={styles.categoryContainer}>
            {event.category === 'football' && (
              <FontAwesomeIcon
                icon={faFootball as IconProp}
                color={color.white}
                size={14}
              />
            )}
            {event.category === 'book' && (
              <FontAwesomeIcon
                icon={faBook as IconProp}
                color={color.white}
                size={14}
              />
            )}
            {event.category === 'music' && (
              <FontAwesomeIcon
                icon={faMusic as IconProp}
                color={color.white}
                size={14}
              />
            )}
            {event.category === 'palette' && (
              <FontAwesomeIcon
                icon={faPalette as IconProp}
                color={color.white}
                size={14}
              />
            )}
            {event.category === 'pizza' && (
              <FontAwesomeIcon
                icon={faPizzaSlice as IconProp}
                color={color.white}
                size={14}
              />
            )}
          </View>
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.title}>{event.title}</Text>
          <Text style={styles.location}>{event.location}</Text>
          <Text style={styles.date}>{event.date}</Text>
        </View>
      </ImageBackground>
    </Pressable>
  );
};

export default EventCard;
