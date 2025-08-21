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
import en from '../../translations/en';

const SettingScreeen = () => {
  const navigation = useNavigation<NavigationProp<SettingStackParams>>();
  return (
    <Layout notScrolled>
      <Header back text={en.settingScreen.title} />
      <View style={styles.container}>
        <View style={styles.firstContainer}>
          <Text style={styles.text}>{en.settingScreen.system}</Text>
          <SettingOption
            title={en.settingScreen.darkMode}
            icon={faMoon}
            switchShow
          />
          <SettingOption
            title={en.settingScreen.notifications}
            icon={faBell}
            switchShow
          />
          <SettingOption
            title={en.settingScreen.language}
            icon={faGlobe}
            go
            onPress={() => navigation.navigate(Route.Language)}
          />
        </View>
        <View style={styles.firstContainer}>
          <Text style={styles.text}>{en.settingScreen.system}</Text>
          <SettingOption
            title={en.settingScreen.reportIssue}
            icon={faPen}
            go
            onPress={() => navigation.navigate(Route.ReportanIssue)}
          />
          <SettingOption
            title={en.settingScreen.supportCenter}
            icon={faHeadphones}
            go
            onPress={() => navigation.navigate(Route.SupportCenter)}
          />
        </View>
        <View style={styles.firstContainer}>
          <Text style={styles.text}>System</Text>
          <SettingOption
            title={en.settingScreen.faq}
            icon={faCircleQuestion}
            go
            onPress={() => navigation.navigate(Route.Faq)}
          />
          <SettingOption
            title={en.settingScreen.terms}
            icon={faBook}
            go
            onPress={() => navigation.navigate(Route.TermOfUSe)}
          />
          <SettingOption
            title={en.settingScreen.privacy}
            icon={faUserLock}
            go
            onPress={() => navigation.navigate(Route.PrivacyPolicy)}
          />
          <SettingOption
            title={en.settingScreen.version}
            icon={faExclamationCircle}
            version={en.settingScreen.current}
          />
        </View>
      </View>
    </Layout>
  );
};

export default SettingScreeen;
