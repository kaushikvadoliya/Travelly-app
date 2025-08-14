import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  button: {
    backgroundColor: color.white,
    width: '92%',
    // height:'7%',
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 17,
  },
  buttonText: {
    color: color.primary,
    fontWeight: '800',
    fontSize: 18,
  },
});

export default styles;
