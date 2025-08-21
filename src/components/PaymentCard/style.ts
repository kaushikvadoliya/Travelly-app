import { Platform, StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  card: {
    width: '49%',
    height: Platform.OS === 'ios' ? 260 : 300,
    borderRadius: 20,
    justifyContent: 'space-between',
    paddingHorizontal: Platform.OS === 'ios' ? 8 : 10,
    paddingVertical: Platform.OS === 'ios' ? 16 : 20,
  },
  logo: {
    height: 40,
    width: 40,
  },
  upperContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardText: {
    fontSize: 16,
    letterSpacing: 2,
    color: color.silver,
  },
  lowerContainer: {
    gap: 5,
  },
  number: {
    fontSize: 14,
    color: color.silver,
  },
  addCard: {
    width: '49%',
    height: Platform.OS === 'ios' ? 260 : 300,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderRadius: 20,
  },
});

export default styles;
