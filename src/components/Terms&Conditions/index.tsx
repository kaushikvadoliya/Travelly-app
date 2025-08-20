import { Image, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { Icon } from '../../utils/Icons';
import styles from './style';
import { Text } from 'react-native-gesture-handler';
import en from '../../translations/en';

const TermsConditions = () => {
  const [check, setCheck] = useState(false);

  const checkButton = () => {
    if (!check) {
      return <Image source={Icon.uncheck} style={styles.image} />;
    } else {
      return <Image source={Icon.check} style={styles.image} />;
    }
  };

  return (
    <View style={styles.mainContainer}>
      <View style={styles.container}>
        <TouchableOpacity onPress={() => setCheck(!check)}>
          {checkButton()}
        </TouchableOpacity>
        <Text style={styles.normalText}>{en.common.accept}</Text>
        <Text style={styles.highlightText}>{en.common.terms}</Text>
        <Text style={styles.normalText}>{en.common.and}</Text>
      </View>
      <View style={styles.secondContainer}>
        <Text style={styles.highlightText}>{en.common.privacy}</Text>
      </View>
    </View>
  );
};

export default TermsConditions;
