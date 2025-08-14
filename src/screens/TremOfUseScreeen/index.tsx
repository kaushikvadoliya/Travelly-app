import React, { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { Text, View } from 'react-native';
import styles from './style';
import { useRoute } from '@react-navigation/native';
import { Route } from '../../navigation/Route';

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
        <Header back text="Term Of Use" />
      ) : (
        <Header back text="Privacy Policy" />
      )}
      <View style={styles.mainContainer}>
        <Text style={styles.text}>
          These Terms of Use constitute a legally binding agreement made between
          you, whether personally or on behalf of an entity (“you”) and
          [business entity name] we, concerning your access to and use of the
          mobile application.
        </Text>
        <Text style={styles.text}>
          You agree that by accessing the application, you have read,
          understood, and agree to be bound by all of these Terms of Use. If you
          do not agree with all of these Terms of Use, then you are expressly
          prohibited from using the Site and you must discontinue use
          immediately.
        </Text>
        <Text style={styles.text}>
          Supplemental Terms of Use or documents that may be posted on the
          application from time to time are hereby expressly incorporated herein
          by reference. We reserve the right, in our sole discretion, to make
          changes or modifications to these Terms of Use at any time and for any
          reason.
        </Text>
        <Text style={styles.text}>
          We will alert you about any changes by updating the “Last updated”
          date of these Terms of Use, and you waive any right to receive
          specific notice of each such change.
        </Text>
      </View>
    </Layout>
  );
};

export default TermOfUseScreen;
