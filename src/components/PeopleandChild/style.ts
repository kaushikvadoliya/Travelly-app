import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  textlabel: {
    color: '#727272',
    fontSize: 16,
    fontWeight: '700',
  },
  container: {
    flexDirection: 'row',
    marginTop: 13,
    gap: 20,
  },
  secondContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  text: {
    fontSize: 18,
    color: color.darkGreen,
    fontWeight: '600',
  },
  line: {
    height: 1,
    backgroundColor: color.darkGreen,
    width: 50,
  },
  lineContainer: {
    flexDirection: 'row',
    marginTop: 5,
    gap: 15,
  },
});

export default styles;
