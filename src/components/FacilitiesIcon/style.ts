import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
    color: color.black,
  },
  dark: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
    color: color.lightGrey,
  },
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
