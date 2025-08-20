import { StyleSheet } from 'react-native';
import { Platform } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  active: {
    alignSelf: 'baseline',
    gap: Platform.OS === 'ios' ? 7 : 10,
    paddingHorizontal: Platform.OS === 'ios' ? 5 : 6,
    paddingVertical: Platform.OS === 'ios' ? 10 : 12,
    borderRadius: 10,
    backgroundColor: color.yellow,
    width: Platform.OS === 'ios' ? 40 : 50,
    alignItems: 'center',
  },
  inActive: {
    alignSelf: 'baseline',
    gap: Platform.OS === 'ios' ? 7 : 10,
    paddingHorizontal: Platform.OS === 'ios' ? 5 : 6,
    paddingVertical: Platform.OS === 'ios' ? 10 : 12,
    width: Platform.OS === 'ios' ? 35 : 40,
  },
  container: {
    gap: Platform.OS === 'ios' ? 20 : 21,
    height: Platform.OS === 'ios' ? 65 : 90,
    width: '100%',
  },
  label: {
    fontWeight: '400',
    fontSize: Platform.OS === 'ios' ? 15 : 18,
    color: color.black,
  },
  date: {
    fontWeight: '700',
    fontSize: Platform.OS === 'ios' ? 17 : 20,
    color: color.black,
  },
});

export default styles;
