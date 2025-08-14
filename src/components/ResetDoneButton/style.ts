import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    width: '100%',
  },
  resetButton: {
    width: '52%',
  },
  doneButton: {
    width: '52%',
  },
  resetText: {
    color: color.primary,
    fontSize: 22,
    fontWeight: '800',
  },
  doneText: {
    color: color.white,
    fontSize: 22,
    fontWeight: '800',
  },
});

export default styles;
