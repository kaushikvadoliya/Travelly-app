import { Text, View } from 'react-native';
import styles from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faUser } from '@fortawesome/free-regular-svg-icons/faUser';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { color } from '../../utils/color';
import { faChild } from '@fortawesome/free-solid-svg-icons/faChild';

type Props = {
  text?: string;
};

const PeopleandChild = ({ text }: Props) => {
  return (
    <View>
      <Text style={styles.textlabel}>{text}</Text>
      <View style={styles.container}>
        <View style={styles.secondContainer}>
          <FontAwesomeIcon
            icon={faUser as IconProp}
            size={20}
            color={color.darkGreen}
          />
          <Text style={styles.text}>2</Text>
        </View>
        <View style={styles.secondContainer}>
          <FontAwesomeIcon
            icon={faChild as IconProp}
            size={20}
            color={color.darkGreen}
          />
          <Text style={styles.text}>1</Text>
        </View>
      </View>
      <View style={styles.lineContainer}>
        <View style={styles.line} />
        <View style={styles.line} />
      </View>
    </View>
  );
};

export default PeopleandChild;
