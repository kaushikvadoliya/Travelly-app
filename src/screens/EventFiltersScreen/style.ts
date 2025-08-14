import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  firstContainer: {
    marginTop: 25,
    paddingHorizontal: 16,
  },
  sliderContainer: {
    marginTop: 35,
    paddingHorizontal: 16,
    gap: 5,
  },
  sortByContainer: {
    paddingHorizontal: 16,
    marginTop: 35,
  },
  butttonContainer: {
    paddingHorizontal: 16,
    marginBottom: 36,
    backgroundColor: color.backgroudcolor,
  },
  smallFieldContainer: {
    flexDirection: 'row',
    gap: 15,
  },
});

export default styles;
