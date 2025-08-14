import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'justify',
    color: color.black,
    fontWeight: '300',
  },
  mainContainer: {
    paddingHorizontal: 16,
    marginTop: 25,
    gap: 20,
  },
});

export default styles;
