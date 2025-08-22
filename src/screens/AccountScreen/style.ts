import { Platform, StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  mainContainer: {
    paddingHorizontal: 20,
  },
  image: {
    height: Platform.OS === 'ios' ? 110 : 130,
    width: Platform.OS === 'ios' ? 110 : 130,
    borderRadius: 20,
  },
  container: {
    alignItems: 'center',
    marginTop: 35,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 15,
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  optionsContainer: {
    gap: 30,
    marginTop: 55,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
  buttonContainer: {
    paddingHorizontal: 16,
    marginBottom: 15,
    backgroundColor: color.backgroudcolor,
  },
});

export default styles;
