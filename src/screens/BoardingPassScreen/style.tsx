import { Platform, StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  mainContainer: {
    paddingHorizontal: 16,
  },
  firstContainer: {
    backgroundColor: color.white,
    alignItems: 'center',
    borderRadius: 20,
    marginTop: 25,
  },
  secondContainer: {
    backgroundColor: color.white,
    borderRadius: 20,
    padding: 25,
    gap: 25,
  },
  thirdContainer: {
    borderRadius: 20,
    backgroundColor: color.white,
    padding: 25,
    gap: 25,
  },
  image: {
    width: Platform.OS === 'ios' ? 200 : 250,
    paddingTop: 20,
    height: Platform.OS === 'ios' ? 200 : 250,
  },
  plane: {
    width: 160,
    height: 35,
  },
  upperContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  lowerContainer: {
    flexDirection: 'row',
    gap: 30,
  },
  buttonContainer: {
    marginBottom: 36,
    paddingHorizontal: 16,
  },
  airlineName: {
    fontSize: 18,
    fontWeight: '500',
    marginTop: 10,
    marginBlock: 25,
  },
});

export default styles;
