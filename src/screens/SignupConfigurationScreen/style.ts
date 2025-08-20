import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  paginationContainer: {
    gap: 4,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  detailsContainer: {
    marginTop: 70,
    alignItems: 'center',
    width: '100%',
    gap: 15,
  },
  text1: {
    fontSize: 27,
    fontWeight: '700',
    textAlign: 'center',
  },
  text2: {
    fontSize: 18,
    fontWeight: '700',
  },

  buttonContainer: {
    alignItems: 'center',
    marginTop: 35,
  },
  secondContainer: {
    alignItems: 'center',
    marginTop: 25,
    gap: 10,
  },
  otpText1: {
    fontSize: 15,
    color: '#797979',
    fontWeight: '500',
  },
  otpText2: {
    fontSize: 17,
    fontWeight: '500',
    color: '#2c7e78',
  },
});

export default styles;
