import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 15,
    width: '100%',
  },
  resetButton: {
    width: '48%',
    backgroundColor: 'white',
    padding: 20,
    alignItems: 'center',
    borderRadius: 20,
  },
  doneButton: {
    width: '48%',
    backgroundColor: color.primary,
    padding: 20,
    alignItems: 'center',
    borderRadius: 20,
  },
  resetText: {
    color: color.primary,
    fontSize: 22,
    fontWeight: '800',
  },
  doneText: {
    color: 'white',
    fontSize: 22,
    fontWeight: '800',
  },
});

export default styles;
