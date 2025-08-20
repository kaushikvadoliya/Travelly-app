import React from 'react';
import NotificationsList from '../../components/NotificationsList';
import styles from './style';
import { View } from 'react-native';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import en from '../../translations/en';

const NotificationsScreen = () => {
  return (
    <Layout stickyHeaderIndices={[0]} notScrolled>
      <Header text={en.common.notifications} withoutBack />
      <View style={styles.sectionList}>
        <NotificationsList />
      </View>
    </Layout>
  );
};

export default NotificationsScreen;
