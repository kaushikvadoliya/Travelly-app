import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    justifyContent: 'center',
  },
  line: {
    width: '48%',
    height: '2%',
    backgroundColor: color.lightGrey,
  },
  text: {
    fontSize: 15,
    color: color.lightGrey,
    fontWeight: '600',
  },
});

export default styles;
