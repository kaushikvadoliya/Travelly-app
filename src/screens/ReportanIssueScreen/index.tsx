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

const ReportanIssueScreen = () => {
  const navigation = useNavigation<NavigationProp<SettingStackParams>>();
  return (
    <>
      <Layout notScrolled>
        <Header back text="Report an Issue" icon />
        <View style={styles.container}>
          <TextInput
            style={styles.inputText}
            placeholder="Write your question or suggestion..."
            numberOfLines={10}
            placeholderTextColor={color.lightGrey}
            multiline={true}
          />
        </View>
      </Layout>
      <View style={styles.buttonContainer}>
        <PrimaryButton title="Save" onPress={() => navigation.goBack()} />
      </View>
    </>
  );
};

export default ReportanIssueScreen;
