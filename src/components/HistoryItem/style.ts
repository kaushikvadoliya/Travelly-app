import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  firstContainer: {
    backgroundColor: color.white,
    paddingHorizontal: 25,
    paddingTop: 20,
    paddingBottom: 25,
    borderRadius: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  secondContainer: {
    paddingHorizontal: 25,
    gap: 15,
    paddingTop: 25,
    paddingBottom: 20,
    backgroundColor: color.white,
    borderRadius: 20,
  },
});

export default styles;
