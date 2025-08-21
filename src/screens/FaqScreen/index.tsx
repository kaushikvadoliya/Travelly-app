import React from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { View } from 'react-native';
import styles from './style';
import DropDown from '../../components/DropDown';
import { faqData } from './data';
import en from '../../translations/en';

const FaqScreen = () => {
  return (
    <Layout notScrolled>
      <Header back text={en.faqScreen.header} />
      <View style={styles.mainContainer}>
        <DropDown
          title={faqData[0].title}
          description={faqData[0].description}
        />
        <DropDown
          title={faqData[1].title}
          description={faqData[1].description}
        />
        <DropDown
          title={faqData[2].title}
          description={faqData[2].description}
        />
        <DropDown
          title={faqData[3].title}
          description={faqData[3].description}
        />
        <DropDown
          title={faqData[4].title}
          description={faqData[4].description}
        />
        <DropDown
          title={faqData[5].title}
          description={faqData[5].description}
        />
      </View>
    </Layout>
  );
};

export default FaqScreen;
