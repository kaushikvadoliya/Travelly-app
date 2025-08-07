import { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ScrollView, Text } from 'react-native-gesture-handler';
import styles from './style';

type DataType = {
  data: string[];
  text ?: string;
};

const ButtonTabs = ({ data, text }: DataType) => {
  const [active, setActive] = useState('');
  return (
    <View>
      <Text style={styles.label}>{text}</Text>
      <ScrollView
        contentContainerStyle={styles.container}
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        {data.map(item => (
          <TouchableOpacity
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
