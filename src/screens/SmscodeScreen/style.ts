import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  detailsContainer: {
    marginTop: 70,
    alignItems: 'center',
    width: '100%',
    gap: 15,
  },
  text1: {
    fontSize: 27,
    fontWeight: '700',
  },
  text2: {
    fontSize: 18,
    fontWeight: '700',
  },
  otpInput: {
    marginTop: 30,
    alignSelf: 'center',
  },
  secondContainer: {
    alignItems: 'center',
    marginTop: 25,
    gap: 10,
  },
  otpText1: {
    fontSize: 15,
    color: color.lightGrey,
    fontWeight: '500',
  },
  otpText2: {
    fontSize: 17,
    fontWeight: '500',
    color: color.darkGreen,
  },
  buttonContainer: {
    alignItems: 'center',
    marginTop: 30,
  },
});

export default styles;
