import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 20,
  },
  button: {
    width: '65%',
  },
  priceContainer: {
    width: '30%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  price: {
    fontSize: 22,
    color: color.darkGreen,
    fontWeight: '700',
    marginBottom: 7,
  },
  text: {
    color: color.darkGreen,
    fontWeight: '700',
  },
});

export default styles;
