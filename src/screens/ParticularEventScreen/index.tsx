import React, { useState } from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import {
  NavigationProp,
  RouteProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import { BookingStackParams } from '../../navigation/types';
import { Text } from 'react-native-gesture-handler';
import { Image } from 'react-native';
import { View } from 'react-native';
import { TouchableOpacity } from 'react-native';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import {
  faBook,
  faCalendar,
  faClock,
  faFootball,
  faHeart,
  faLocationDot,
  faMusic,
  faPalette,
  faPizzaSlice,
} from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { color } from '../../utils/color';
import styles from './style';
import { Images } from '../../utils/Images';
import BookingPrice from '../../components/BookingPrice';
import { Route } from '../../navigation/Route';
import en from '../../translations/en';

const ParticularEventScreeen = () => {
  const route = useRoute<RouteProp<BookingStackParams, 'ParticularEvent'>>();
  const { item } = route.params;
  const navigation = useNavigation<NavigationProp<BookingStackParams>>();
  const [favourite, setFavourite] = useState(false);
  return (
    <>
      <Layout>
        <Header back text={item.title} />
        <View style={styles.mainContainer}>
          <Image style={styles.image} source={{ uri: item.image }} />
          <View style={styles.container}>
            <Text style={styles.title}>{item.title}</Text>
            <View style={styles.iconContainer}>
              <View style={styles.categoryContainer}>
                {item.category === 'football' && (
                  <FontAwesomeIcon
                    icon={faFootball as IconProp}
                    color={color.white}
                    size={22}
                  />
                )}
                {item.category === 'book' && (
                  <FontAwesomeIcon
                    icon={faBook as IconProp}
                    color={color.white}
                    size={22}
                  />
                )}
                {item.category === 'music' && (
                  <FontAwesomeIcon
                    icon={faMusic as IconProp}
                    color={color.white}
                    size={22}
                  />
                )}
                {item.category === 'palette' && (
                  <FontAwesomeIcon
                    icon={faPalette as IconProp}
                    color={color.white}
                    size={22}
                  />
                )}
                {item.category === 'pizza' && (
                  <FontAwesomeIcon
                    icon={faPizzaSlice as IconProp}
                    color={color.white}
                    size={22}
                  />
                )}
              </View>
              <TouchableOpacity
                style={styles.heartContainer}
                onPress={() => setFavourite(!favourite)}
              >
                <FontAwesomeIcon
                  icon={faHeart as IconProp}
                  size={22}
                  color={favourite ? color.red : color.grey}
                />
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.locationdateContainer}>
            <View style={styles.locationContainer}>
              <FontAwesomeIcon
                icon={faLocationDot as IconProp}
                size={20}
                color={color.darkGreen}
              />
              <Text style={styles.location}>{item.location}</Text>
            </View>
            <View style={styles.datetimeContainer}>
              <View style={styles.locationContainer}>
                <FontAwesomeIcon
                  icon={faCalendar as IconProp}
                  size={20}
                  color={color.darkGreen}
                />
                <Text style={styles.location}>{item.date}</Text>
              </View>
              <View style={styles.locationContainer}>
                <FontAwesomeIcon
                  icon={faClock as IconProp}
                  size={20}
                  color={color.darkGreen}
                />
                <Text style={styles.location}>{item.time}</Text>
              </View>
            </View>
          </View>
          <View style={styles.detailsContainer}>
            <Text style={styles.descriptionHeading}>
              {en.common.description}
            </Text>
            <Text style={styles.description} numberOfLines={4}>
              {item.description}
            </Text>
          </View>
          <Text style={styles.LocationText}>{en.common.location}</Text>
          <Image style={styles.mapImage} source={Images.map} />
        </View>
      </Layout>
      <View style={styles.bookingContainer}>
        <BookingPrice
          price={item.price}
          onPress={() => navigation.navigate(Route.Payment, { item })}
        />
      </View>
    </>
  );
};

export default ParticularEventScreeen;
