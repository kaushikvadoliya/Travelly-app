import { StyleSheet } from 'react-native';
import { Platform } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  image: {
    height: 28,
    width: 28,
    marginRight: 10,
  },
  container: {
    flexDirection: 'row',
    gap: 7,
  },
  mainContainer: {
    width: '100%',
    alignItems: 'center',
  },
  normalText: {
    fontSize: Platform.OS === 'ios' ? 19 : 22,
    fontWeight: '600',
  },
  highlightText: {
    fontSize: Platform.OS === 'ios' ? 19 : 22,
    color: color.lightblue,
    fontWeight: '600',
  },
  secondContainer: {
    alignSelf: 'flex-start',
    marginLeft: 70,
  },
});

export default styles;
