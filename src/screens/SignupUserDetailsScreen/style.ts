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
  },
  text2: {
    fontSize: 18,
    fontWeight: '700',
  },
  keyboard: {
    flex: 1,
  },
  inputFields: {
    width: '100%',
    marginTop: 50,
    gap: 35,
  },
  secondContainer: {
    alignItems: 'center',
    gap: 15,
  },
  buttonContainer: {
    marginTop: 35,
    alignItems: 'center',
  },
  termsConditionsContainer: {
    alignItems: 'center',
    marginTop: 10,
  },
});

export default styles;
