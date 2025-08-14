import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  activeSlide: {
    backgroundColor: color.black,
    width: '23%',
    height: '10%',
  },
  inactiveSlide: {
    backgroundColor: color.grey,
    width: '23%',
    height: '10%',
  },
});

export default styles;
