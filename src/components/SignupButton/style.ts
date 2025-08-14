import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  newText: {
    fontSize: 16,
    fontWeight: '500',
    marginRight: '7%',
  },
  signupButton: {
    fontSize: 18,
    fontWeight: '600',
    color: color.darkGreen,
  },
});

export default styles;
