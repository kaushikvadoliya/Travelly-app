import { SectionList } from 'react-native';
import { notificationData } from './data';
import { Text } from 'react-native-gesture-handler';
import styles from './style';
import { View } from 'react-native';

const NotificationsList = () => {
  return (
    <SectionList
      style={styles.sectionContainer}
      showsVerticalScrollIndicator={false}
      stickySectionHeadersEnabled={false}
      sections={notificationData}
      bounces={false}
      renderSectionHeader={({ section: { title } }) => (
        <Text style={styles.header}>{title}</Text>
      )}
      renderItem={({ item }) => (
        <View style={styles.container}>
          <View style={styles.secondContainer}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.time}>{item.time}</Text>
          </View>
          <Text style={styles.text}>{item.text}</Text>
        </View>
      )}
    />
  );
};

export default NotificationsList;
