import React, { useState } from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import styles from './style';
import { color } from '../../utils/color';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { faCircle } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import PrimaryButton from '../../components/PrimaryButton';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { SettingStackParams } from '../../navigation/types';

type CountryData = {
  id: number;
  name: string;
  image: string;
};

const countrys: CountryData[] = [
  {
    id: 1,
    name: 'English',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Flag_of_the_United_States.svg/1200px-Flag_of_the_United_States.svg.png',
  },
  {
    id: 2,
    name: 'Hindi',
    image: 'https://cdn.britannica.com/97/1597-050-008F30FA/Flag-India.jpg',
  },
  {
    id: 3,
    name: 'Chinese',
    image: 'https://flagpedia.net/data/flags/w1600/cn.png',
  },
  {
    id: 4,
    name: 'Ukraine',
    image:
      'https://www.worldatlas.com/r/w2560-q80/upload/16/cd/63/shutterstock-200069432.jpg',
  },
];

const LanguageScreen = () => {
  const [active, setActive] = useState(1);
  const navigation = useNavigation<NavigationProp<SettingStackParams>>();
  return (
    <>
      <Layout>
        <Header back text="Language" />
        <View style={styles.mainContainer}>
          {countrys.map(item => (
            <View key={item.id} style={styles.container}>
              <View style={styles.firstContainer}>
                <Image source={{ uri: item.image }} style={styles.image} />
                <Text style={styles.text}>{item.name}</Text>
              </View>
              <TouchableOpacity
                style={styles.button}
                onPress={() => setActive(item.id)}
              >
                <FontAwesomeIcon
                  icon={faCircle as IconProp}
                  size={16}
                  color={
                    active === item.id ? color.darkGreen : color.backgroudcolor
                  }
                />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </Layout>
      <View style={styles.buttonContainer}>
        <PrimaryButton title="Save" onPress={() => navigation.goBack()} />
      </View>
    </>
  );
};

export default LanguageScreen;
