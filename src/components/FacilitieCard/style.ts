import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  activeButton: {
    padding: 15,
    backgroundColor: color.secondary,
    borderRadius: 15,
  },
  inActiveButton: {
    padding: 15,
    backgroundColor: color.white,
    borderRadius: 15,
  },
});

export default styles;
