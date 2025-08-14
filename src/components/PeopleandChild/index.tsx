import { ScrollView, Text, View } from 'react-native';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { color } from '../../utils/color';
import styles from './style';

type IconType = {
  icon: any;
  person?: number;
};

type Props = {
  text: string;
  iconData: IconType[];
};

const PeopleandChild = ({ text, iconData }: Props) => {
  return (
    <View>
      <Text style={styles.textlabel}>{text}</Text>
      <ScrollView horizontal>
        {iconData.map((item, index) => (
          <View style={styles.container}>
            <FontAwesomeIcon
              key={index}
              icon={item.icon}
              size={20}
              color={item.person ? color.darkGreen : '#727272'}
            />
            {item.person ? (
              <Text style={styles.text}>{item.person}</Text>
            ) : (
              <Text style={styles.text}>{}</Text>
            )}
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default PeopleandChild;

//  <View style={styles.secondContainer}>
//           <FontAwesomeIcon
//             icon={faUser as IconProp}
//             size={20}
//             color={color.darkGreen}
//           />
//           <Text style={styles.text}>2</Text>
//         </View>
