import { Platform, StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  mainContainer: {
    marginTop: 25,
    paddingHorizontal: 16,
  },
  image: {
    width: Platform.OS === 'ios' ? 200 : 250,
    paddingTop: 20,
    height: Platform.OS === 'ios' ? 200 : 250,
  },
  firstContainer: {
    alignItems: 'center',
    backgroundColor: color.white,
    borderRadius: 20,
  },
  secondContainer: {
    backgroundColor: color.white,
    padding: 25,
    gap: 30,
    borderRadius: 20,
  },
  upeerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  buttonContainer: {
    marginBottom: 36,
    alignItems: 'center',
    backgroundColor: color.backgroudcolor,
  },
});

export default styles;
