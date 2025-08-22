import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';
import { Platform } from 'react-native';

const styles = StyleSheet.create({
  image: {
    height: Platform.OS === 'ios' ? 130 : 150,
    width: Platform.OS === 'ios' ? 130 : 150,
    borderRadius: 20,
  },
  container: {
    alignItems: 'center',
    marginTop: 30,
  },
  iconContainer: {
    padding: 6,
    borderRadius: 10,
    backgroundColor: color.backgroudcolor,
    position: 'absolute',
    top: Platform.OS === 'ios' ? '72%' : 94,
    right: Platform.OS === 'ios' ? '32%' : 155,
  },
  detailsContainer: {
    marginTop: 35,
    gap: 15,
    paddingHorizontal: 16,
  },
  buttonContainer: {
    paddingHorizontal: 16,
    paddingBottom: 15,
    backgroundColor: color.backgroudcolor,
  },
  keyboardStyle: {
    flex: 1,
  },
});

export default styles;
