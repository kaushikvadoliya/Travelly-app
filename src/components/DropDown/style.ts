import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 18,
    fontWeight: '500',
    color: color.darkGreen,
  },
  text: {
    fontSize: 16,
    fontWeight: '400',
    textAlign: 'justify',
    lineHeight: 24,
    marginTop: 10,
    color: color.black,
  },
});

export default styles;
