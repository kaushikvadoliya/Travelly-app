import { StyleSheet } from 'react-native';
import { Platform } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: color.white,
    padding: 2,
    borderRadius: 16,
    width: '92%',
  },
  iconContainer: {
    backgroundColor: color.primary,
    padding: Platform.OS === 'ios' ? 7 : 10,
    borderRadius: 12,
    marginLeft: 5,
  },
  input: {
    backgroundColor: color.white,
    width: '90%',
    paddingLeft: 10,
    fontSize: 17,
    fontWeight: '600',
    borderRadius: 20,
  },
});

export default styles;
