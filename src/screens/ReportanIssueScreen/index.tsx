import React from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { TextInput } from 'react-native-gesture-handler';
import { View } from 'react-native';
import styles from './style';
import { color } from '../../utils/color';
import PrimaryButton from '../../components/PrimaryButton';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { SettingStackParams } from '../../navigation/types';
import en from '../../translations/en';

const ReportanIssueScreen = () => {
  const navigation = useNavigation<NavigationProp<SettingStackParams>>();
  return (
    <>
      <Layout notScrolled>
        <Header back text={en.reportAnIssueScreen.header} icon />
        <View style={styles.container}>
          <TextInput
            style={styles.inputText}
            placeholder={en.reportAnIssueScreen.placeholder}
            numberOfLines={10}
            placeholderTextColor={color.lightGrey}
            multiline={true}
          />
        </View>
      </Layout>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title={en.common.save}
          onPress={() => navigation.goBack()}
        />
      </View>
    </>
  );
};

export default ReportanIssueScreen;
