import { Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import BackButton from '../BackButtonImage';
import styles from './style';
import Pagination from '../Pagination';
import { color } from '../../utils/color';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faPaperclip } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';

type HeaderType = {
  text?: string;
  pagination?: boolean;
  slide?: number;
  back?: boolean;
  withoutBack?: boolean;
  icon?: boolean;
};

const Header = ({
  text,
  pagination,
  slide,
  back,
  withoutBack,
  icon,
}: HeaderType) => {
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
          <TouchableOpacity style={styles.icon}>
            {icon && (
              <FontAwesomeIcon icon={faPaperclip as IconProp} size={22} />
            )}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Header;
