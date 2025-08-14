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
    marginBottom: '50%',
  },
  buttonContainer: {
    marginTop: 25,
    alignItems: 'center',
  },
});

export default styles;
