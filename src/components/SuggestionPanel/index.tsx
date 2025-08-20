import { ScrollView, TouchableOpacity } from 'react-native';
import { panel } from './data';
import { useState } from 'react';
import styles from './style';
import { Text } from 'react-native';

const SuggestionPanel = () => {
  const [active, setActive] = useState('Recommended');

  return (
    <ScrollView contentContainerStyle={styles.container} horizontal>
      {panel.map(item => (
        <TouchableOpacity
          onPress={() => setActive(item.title)}
          key={item.id}
          style={[styles.button, active === item.title && styles.activeColor]}
        >
          <Text
            style={[active === item.title && styles.activeText, styles.text]}
          >
            {item.title}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

export default SuggestionPanel;
