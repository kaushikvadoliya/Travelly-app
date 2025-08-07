import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

export default StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 12,
    marginVertical: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 2,
    marginBottom: 5,
    color: '#727272',
  },
  activeButton: {
    backgroundColor: color.secondary,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 13,
  },
  inactiveButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 13,
  },
  activeText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 15,
  },
  inactiveText: {
    color: color.secondary,
    fontWeight: '600',
    fontSize: 15,
  },
});
