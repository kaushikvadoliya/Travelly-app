import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  mainContainer: {
    gap: 30,
    marginTop: 50,
    paddingHorizontal: 16,
  },
  detailsContainer: {
    gap: 15,
  },
  enterSms: {
    fontSize: 27,
    fontWeight: '700',
    textAlign: 'center',
  },
  weHave: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  otpInput: {
    alignSelf: 'center',
  },
  resendContainer: {
    gap: 10,
  },
  didnot: {
    fontSize: 15,
    color: color.lightGrey,
    fontWeight: '500',
    textAlign: 'center',
  },
  resend: {
    fontSize: 17,
    fontWeight: '500',
    color: color.darkGreen,
    textAlign: 'center',
  },
});

export default styles;
