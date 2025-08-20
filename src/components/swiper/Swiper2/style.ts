import { Platform, StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  conatiner: {
    paddingTop: '25%',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  image: {
    height: Platform.OS === 'ios' ? 400 : 500,
    width: '100%',
    borderRadius: 20,
  },
  buttonContainer: {
    marginTop: 25,
    alignItems: 'center',
    marginBottom: 30,
    flex: 1,
    justifyContent: 'flex-end',
  },
  text: {
    fontSize: 20,
    fontWeight: '500',
    textAlign: 'center',
    width: '70%',
    marginTop: '8%',
  },
});

export default styles;
