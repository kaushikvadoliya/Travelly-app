import { ImageBackground, Pressable, Text, View } from 'react-native';
import { HotelType } from '../../types/data';
import styles from './style';
import Stars from '../Stars';
import en from '../../translations/en';

type HotelProps = {
  Hotel: HotelType;
  onPress?: () => void;
};

const HotelItem = ({ Hotel, onPress }: HotelProps) => {
  return (
    <Pressable
      onPress={() => {
        if (onPress) onPress();
      }}
      style={styles.container}
    >
      <ImageBackground
        borderRadius={20}
        style={styles.image}
        source={{ uri: Hotel.image }}
      >
        <View style={styles.starContainer}>
          <Stars />
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.title}>{Hotel.title}</Text>
          <Text style={styles.location}>{Hotel.location}</Text>
          <Text style={styles.price}>
            ${Hotel.price}/{en.common.night}
          </Text>
        </View>
      </ImageBackground>
    </Pressable>
  );
};

export default HotelItem;
