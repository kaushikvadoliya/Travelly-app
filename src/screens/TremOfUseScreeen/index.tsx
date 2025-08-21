import React, { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { Text, View } from 'react-native';
import styles from './style';
import { useRoute } from '@react-navigation/native';
import { Route } from '../../navigation/Route';
import en from '../../translations/en';

const TermOfUseScreen = () => {
  const [Terms, setTerms] = useState(false);
  const route = useRoute();

  useEffect(() => {
    if (route.name === Route.TermOfUSe) {
      setTerms(true);
    } else {
      setTerms(false);
    }
  }, [route.name]);
  return (
    <Layout>
      {Terms ? (
        <Header back text={en.termsScreen.termHeader} />
      ) : (
        <Header back text={en.termsScreen.privacyHeader} />
      )}
      <View style={styles.mainContainer}>
        <Text style={styles.text}>{en.termsScreen.paragraph1}</Text>
        <Text style={styles.text}>{en.termsScreen.paragraph2}</Text>
        <Text style={styles.text}>{en.termsScreen.paragraph3}</Text>
        <Text style={styles.text}>{en.termsScreen.paragraph4}</Text>
      </View>
    </Layout>
  );
};

export default TermOfUseScreen;
