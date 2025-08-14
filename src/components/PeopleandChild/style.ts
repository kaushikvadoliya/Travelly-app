import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  textlabel: {
    color: color.lightGrey,
    fontSize: 16,
    fontWeight: '700',
  },
  container: {
    flexDirection: 'row',
    marginTop: 13,
    gap: 15,
    borderBottomWidth: 1,
    borderBottomColor: color.darkGreen,
    paddingBottom: 5,
    marginRight: 20,
    paddingRight: 10,
  },
  text: {
    fontSize: 18,
    color: color.darkGreen,
    fontWeight: '600',
  },
});

export default styles;
