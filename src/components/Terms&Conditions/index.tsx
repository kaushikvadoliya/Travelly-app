import { Image, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { Icon } from '../../utils/Icons';
import styles from './style';
import { Text } from 'react-native-gesture-handler';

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
    <View>
      <View style={styles.container}>
        <TouchableOpacity onPress={() => setCheck(!check)}>
          {checkButton()}
        </TouchableOpacity>
        <Text style={styles.normalText}>I accept</Text>
        <Text style={styles.highlightText}>Terme and conditions</Text>
        <Text style={styles.normalText}>and</Text>
      </View>
      <View style={styles.secondContainer}>
        <Text style={styles.highlightText}>Privacy Policy</Text>
      </View>
    </View>
  );
};

export default TermsConditions;
