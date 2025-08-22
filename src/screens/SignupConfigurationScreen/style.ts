import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  mainContainer: {
    marginTop: 50,
    paddingHorizontal: 16,
    gap: 35,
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
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
  },

  container: {
    gap: 10,
  },
  linkText1: {
    fontSize: 15,
    color: color.lightGrey,
    textAlign: 'center',
    fontWeight: '500',
  },
  resend: {
    fontSize: 17,
    fontWeight: '500',
    textAlign: 'center',
    color: color.darkGreen,
  },
});

export default styles;
