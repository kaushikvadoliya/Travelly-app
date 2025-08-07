import { Text, View } from 'react-native';
import React from 'react';
import BackButton from '../BackButtonImage';
import styles from './style';
import Pagination from '../Pagination';
import { color } from '../../utils/color';

type HeaderType = {
  text?: string;
  pagination?: boolean;
  slide?: number;
  back?: boolean;
  withoutBack?: boolean;
};

const Header = ({ text, pagination, slide, back, withoutBack }: HeaderType) => {
  return (
    <View style={{ backgroundColor: color.backgroudcolor }}>
      {pagination && (
        <View style={styles.paginationContainer}>
          <Pagination slide={slide} />
        </View>
      )}
      <View style={styles.container}>
        {back && <BackButton />}
        <View
          style={!withoutBack ? styles.textContainer : styles.textBackContainer}
        >
          <Text style={styles.text}>{text}</Text>
        </View>
      </View>
    </View>
  );
};

export default Header;
