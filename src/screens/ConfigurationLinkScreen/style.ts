import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  mianContainer: {
    marginTop: 50,
    paddingHorizontal: 16,
    gap: 30,
  },
  detailsContainer: {
    gap: 15,
  },
  check: {
    fontSize: 27,
    fontWeight: '700',
    textAlign: 'center',
  },
  weHave: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  container: {
    gap: 10,
  },
  didnot: {
    fontSize: 15,
    color: color.lightGrey,
    textAlign: 'center',
    fontWeight: '500',
  },
  resend: {
    fontSize: 17,
    fontWeight: '500',
    color: color.darkGreen,
    textAlign: 'center',
  },
});

export default styles;
