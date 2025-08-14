import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  image: {
    height: 270,
    width: '100%',
    borderRadius: 20,
  },
  container: {
    width: '100%',
    backgroundColor: color.white,
    paddingVertical: 20,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    fontWeight: '800',
    color: color.black,
  },
  borderContainer: {
    width: '100%',
    alignItems: 'center',
  },
  dashed: {
    borderWidth: 1,
    width: '94%',
    borderStyle: 'dashed',
  },
});

export default styles;
