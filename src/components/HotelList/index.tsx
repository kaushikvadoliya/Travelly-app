import { ImageBackground, Pressable, Text, View } from 'react-native';
import { HotelType } from '../../types/data';
import styles from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { color } from '../../utils/color';
import { useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';

type HotelProps = {
  Hotel: HotelType;
};

const HotelList = ({ Hotel }: HotelProps) => {
  const navigation = useNavigation<any>();

  return (
    <Pressable
      onPress={() => navigation.navigate(Route.ParticularHotel)}
      style={styles.container}
    >
      <ImageBackground
        borderRadius={20}
        style={styles.image}
        source={{ uri: Hotel.image }}
      >
        <View style={styles.starContainer}>
          <FontAwesomeIcon
            icon={faStar as IconProp}
            size={13}
            color={color.primary}
          />
          <FontAwesomeIcon
            icon={faStar as IconProp}
            size={13}
            color={color.primary}
          />
          <FontAwesomeIcon
            icon={faStar as IconProp}
            size={13}
            color={color.primary}
          />
          <FontAwesomeIcon
            icon={faStar as IconProp}
            size={13}
            color={color.primary}
          />
          <FontAwesomeIcon
            icon={faStar as IconProp}
            size={13}
            color={color.primary}
          />
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.title}>{Hotel.title}</Text>
          <Text style={styles.location}>{Hotel.location}</Text>
          <Text style={styles.price}>${Hotel.price}/night</Text>
        </View>
      </ImageBackground>
    </Pressable>
  );
};

export default HotelList;
