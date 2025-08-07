import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal:16,
    backgroundColor:color.backgroudcolor
  },
  icon: {
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: color.primary,
    borderRadius: 13,
  },
  text: {
    color: 'black',
    fontWeight: '400',
    fontSize: 15,
  },
});

export default styles;
