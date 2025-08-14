import { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ScrollView, Text } from 'react-native-gesture-handler';
import styles from './style';

type DataType = {
  data: string[];
  text?: string;
  dark?: boolean;
  defaultvalue?: string;
};

const ButtonTabs = ({ data, text, dark, defaultvalue }: DataType) => {
  const [active, setActive] = useState(defaultvalue || '');
  return (
    <View>
      <Text style={dark ? styles.dark : styles.label}>{text}</Text>
      <ScrollView
        contentContainerStyle={styles.container}
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        {data.map((item, index) => (
          <TouchableOpacity
            key={index.toString()}
            onPress={() => setActive(item)}
            style={
              active === item ? styles.activeButton : styles.inactiveButton
            }
          >
            <Text
              style={active === item ? styles.activeText : styles.inactiveText}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default ButtonTabs;
