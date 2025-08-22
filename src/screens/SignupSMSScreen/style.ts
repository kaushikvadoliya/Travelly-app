import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  detailsContainer: {
    gap: 15,
  },
  mainContainer: {
    gap: 30,
    marginTop: 50,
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
  textContainer: {
    alignItems: 'center',
    gap: 10,
  },
  didreceive: {
    fontSize: 15,
    color: color.lightGrey,
    fontWeight: '500',
  },
  resend: {
    fontSize: 17,
    fontWeight: '500',
    color: color.darkGreen,
  },
  buttonContainer: {
    paddingHorizontal: 16,
  },
});

export default styles;
