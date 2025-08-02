import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import NotificationsList from '../../components/NotificationsList';
import { Text } from 'react-native-gesture-handler';
import styles from './style';
import { View } from 'react-native';

const NotificationsScreen = () => {
  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.text}>Notifications</Text>
      </View>
      <View style={styles.sectionList}>
        <NotificationsList />
      </View>
    </SafeAreaView>
  );
};

export default NotificationsScreen;
