import React from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { Image, Text, View } from 'react-native';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { color } from '../../utils/color';
import styles from './style';
import { Images } from '../../utils/Images';
import PrimaryButton from '../../components/PrimaryButton';
import { useNavigation } from '@react-navigation/native';
import { Route } from '../../navigation/Route';

const ConfirmationScreeen = () => {
  const navigation = useNavigation<any>();
  return (
    <>
      <Layout notScrolled>
        <Header back text="Confirmation" />
        <View style={styles.mainContainer}>
          <View style={styles.iconContainer}>
            <FontAwesomeIcon
              icon={faCheck as IconProp}
              size={70}
              color={color.white}
            />
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.doneText}>Done</Text>
            <View style={styles.innerContainer}>
              <Text style={styles.text}>
                Your ticket successfully downloaded
              </Text>
            </View>
          </View>
          <Image style={styles.image} source={Images.ticket} />
        </View>
      </Layout>
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="Return to Home"
          onPress={() => {
            navigation.popToTop() || navigation.navigate(Route.Home);
          }}
        />
      </View>
    </>
  );
};

export default ConfirmationScreeen;
