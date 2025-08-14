import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 18,
  },
  logo: {
    height: 35,
    width: 35,
  },
  logoContainer: {
    backgroundColor: color.white,
    height: 60,
    width: 60,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
});

export default styles;
