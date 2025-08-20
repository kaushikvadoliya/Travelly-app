import React from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import SettingOption from '../../components/SettingOption';
import { Text, View } from 'react-native';
import styles from './style';
import {
  faBell,
  faCircleQuestion,
  faExclamationCircle,
  faGlobe,
  faHeadphones,
  faMoon,
  faPen,
  faUserLock,
} from '@fortawesome/free-solid-svg-icons';
import { faBook } from '@fortawesome/free-solid-svg-icons/faBook';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';
import { SettingStackParams } from '../../navigation/types';

const SettingScreeen = () => {
  const navigation = useNavigation<NavigationProp<SettingStackParams>>();
  return (
    <Layout notScrolled>
      <Header back text="Setting" />
      <View style={styles.container}>
        <View style={styles.firstContainer}>
          <Text style={styles.text}>System</Text>
          <SettingOption title="Dark Mode" icon={faMoon} switchShow />
          <SettingOption title="Notifications" icon={faBell} switchShow />
          <SettingOption
            title="Language"
            icon={faGlobe}
            go
            onPress={() => navigation.navigate(Route.Language)}
          />
        </View>
        <View style={styles.firstContainer}>
          <Text style={styles.text}>System</Text>
          <SettingOption
            title="Report an issue"
            icon={faPen}
            go
            onPress={() => navigation.navigate(Route.ReportanIssue)}
          />
          <SettingOption
            title="Support Center"
            icon={faHeadphones}
            go
            onPress={() => navigation.navigate(Route.SupportCenter)}
          />
        </View>
        <View style={styles.firstContainer}>
          <Text style={styles.text}>System</Text>
          <SettingOption
            title="FAQ"
            icon={faCircleQuestion}
            go
            onPress={() => navigation.navigate(Route.Faq)}
          />
          <SettingOption
            title="Term of Use"
            icon={faBook}
            go
            onPress={() => navigation.navigate(Route.TermOfUSe)}
          />
          <SettingOption
            title="Privacy Policy"
            icon={faUserLock}
            go
            onPress={() => navigation.navigate(Route.PrivacyPolicy)}
          />
          <SettingOption
            title="Version"
            icon={faExclamationCircle}
            version="10.0.1"
          />
        </View>
      </View>
    </Layout>
  );
};

export default SettingScreeen;
