import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

export default StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 2,
    marginBottom: 5,
    color: color.lightGrey,
  },
  activeButton: {
    backgroundColor: color.secondary,
    paddingHorizontal: 22,
    paddingVertical: 8,
    borderRadius: 13,
  },
  inactiveButton: {
    backgroundColor: color.white,
    paddingHorizontal: 22,
    paddingVertical: 8,
    borderRadius: 13,
  },
  activeText: {
    color: color.white,
    fontWeight: '600',
    fontSize: 15,
  },
  inactiveText: {
    color: color.secondary,
    fontWeight: '600',
    fontSize: 15,
  },
  dark: {
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 2,
    marginBottom: 5,
    color: color.black,
  },
});
