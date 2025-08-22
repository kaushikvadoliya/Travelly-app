import { Platform, StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  firstContainer: {
    flexDirection: 'row',
    gap: 15,
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
  },
  version: {
    fontSize: 15,
    color: color.lightGrey,
    fontWeight: '600',
  },
  switch: {
    left: Platform.OS === 'android' ? 10 : undefined,
  },
});

export default styles;
