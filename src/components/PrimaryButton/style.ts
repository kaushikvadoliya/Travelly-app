import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  baseStyle: {
    width: '100%',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 17,
    flexDirection: 'row',
    gap: 10,
  },
  primary: {
    backgroundColor: color.primary,
  },
  secondary: {
    backgroundColor: color.white,
  },
  destructive: {
    backgroundColor: color.white,
  },
  inActive: {
    backgroundColor: color.grey,
  },
  buttonText: {
    fontWeight: '800',
    fontSize: 18,
  },
  primaryText: {
    color: color.white,
  },
  secondaryText: {
    color: color.primary,
  },
  destructiveText: {
    color: 'red',
  },
  inActiveText: {
    color: color.white,
  },
  newButton: {
    width: '92%',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 17,
  },
  newText: {
    fontWeight: '800',
    fontSize: 18,
  },
});

export default styles;
