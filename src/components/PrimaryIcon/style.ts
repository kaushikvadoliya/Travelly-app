import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  button: {
    height: 35,
    width: 35,
  },
  buttonContainer: {
    backgroundColor: color.primary,
    height: 60,
    width: 60,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
});

export default styles;
