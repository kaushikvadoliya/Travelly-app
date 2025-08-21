import React from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { Text, View } from 'react-native';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import styles from './style';
import en from '../../translations/en';

const SupportCenterScreen = () => {
  return (
    <Layout>
      <Header back text={en.supportScreen.header} />
      <View style={styles.mainContainer}>
        <Text style={styles.text}>{en.supportScreen.description}</Text>
        <View style={styles.container}>
          <FontAwesomeIcon icon={faPhone as IconProp} size={22} />
          <Text style={styles.text}>{en.supportScreen.phone}</Text>
        </View>
        <View style={styles.container}>
          <FontAwesomeIcon icon={faEnvelope as IconProp} size={22} />
          <Text style={styles.text}>{en.supportScreen.email}</Text>
        </View>
      </View>
    </Layout>
  );
};

export default SupportCenterScreen;
