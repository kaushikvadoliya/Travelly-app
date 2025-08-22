import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  text: {
    fontSize: 28,
    fontWeight: '700',
    marginTop: 50,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 45,
  },
  iconContainer: {
    marginTop: 25,
    marginBottom: 100,
  },
  container: {
    flex: 1,
    alignItems: 'center',
  },
  detailsContainer: {
    flexDirection: 'row',
    bottom: 75,
    gap: 5,
    justifyContent: 'center',
  },
  createAccount: {
    fontSize: 15,
    fontWeight: '500',
  },
  signup: {
    fontSize: 17,
    fontWeight: '500',
    color: color.darkGreen,
  },
});

export default styles;
