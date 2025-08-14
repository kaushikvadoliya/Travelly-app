import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  firstContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: color.white,
    paddingVertical: 20,
    paddingHorizontal: 15,
    borderRadius: 20,
  },
  secondContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: color.white,
    paddingTop: 30,
    paddingHorizontal: 15,
    borderRadius: 20,
    paddingBottom: 20,
  },
  image: {
    width: 160,
    height: 50,
  },
});

export default styles;
