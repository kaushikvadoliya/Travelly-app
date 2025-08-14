import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';
import { Platform } from 'react-native';

const styles = StyleSheet.create({
  mainContainer: {
    paddingHorizontal: 16,
  },
  firstContainer: {
    marginTop: 25,
    gap: 10,
  },
  secondContainer: {
    marginTop: 17,
  },
  smallFieldContainer: {
    flexDirection: 'row',
    gap: 15,
  },
  icon: {
    backgroundColor: color.primary,
    padding: Platform.OS === 'ios' ? 12 : 15,
    alignSelf: 'flex-end',
    position: 'absolute',
    borderRadius: 12,
    top: Platform.OS === 'ios' ? 65 : 90,
    right: Platform.OS === 'ios' ? 50 : 55,
  },
  thirdContainer: {
    marginVertical: 35,
  },
  fourthContainer: {
    marginVertical: 35,
  },
  buttonContainer: {
    alignItems: 'center',
  },
});

export default styles;
