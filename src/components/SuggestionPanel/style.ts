import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  activeColor: {
    backgroundColor: color.secondary,
  },
  button: {
    borderRadius: 10,
  },
  container: {
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
    height: 40,
  },
  activeText: {
    color: color.white,
    paddingHorizontal: 7,
    paddingVertical: 3,
    margin: 5,
  },
  text: {
    fontSize: 15,
    fontWeight: '500',
  },
});

export default styles;
