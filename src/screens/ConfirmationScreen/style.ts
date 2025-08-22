import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  mainContainer: {
    paddingHorizontal: 16,
    marginTop: 30,
  },
  iconContainer: {
    padding: 20,
    backgroundColor: color.primary,
    borderRadius: 35,
    alignSelf: 'center',
  },
  textContainer: {
    marginTop: 30,
    alignItems: 'center',
    gap: 15,
  },
  innerContainer: {
    width: 200,
  },
  doneText: {
    fontSize: 30,
    fontWeight: '700',
  },
  text: {
    fontSize: 18,
    fontWeight: '500',
    textAlign: 'center',
  },
  image: {
    width: '100%',
    height: 300,
    marginTop: 20,
  },
  buttonContainer: {
    marginBottom: 36,
    paddingHorizontal: 16,
    backgroundColor: color.backgroudcolor,
  },
});

export default styles;
