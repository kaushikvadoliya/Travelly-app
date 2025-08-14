import React from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { Text, View } from 'react-native';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import styles from './style';

const SupportCenterScreen = () => {
  return (
    <Layout>
      <Header back text="Support Center" />
      <View style={styles.mainContainer}>
        <Text style={styles.text}>
          If you have any quetions or concerns, Please contact us
        </Text>
        <View style={styles.container}>
          <FontAwesomeIcon icon={faPhone as IconProp} size={22} />
          <Text style={styles.text}>+38 (012) 345 67 89</Text>
        </View>
        <View style={styles.container}>
          <FontAwesomeIcon icon={faEnvelope as IconProp} size={22} />
          <Text style={styles.text}>company.name@gmail.com</Text>
        </View>
      </View>
    </Layout>
  );
};

export default SupportCenterScreen;
