import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';
const styles = StyleSheet.create({
  container: {
    marginVertical: 25,
    paddingHorizontal: 16,
    gap: 18,
  },
  tripContainer: {
    marginVertical: 25,
    paddingHorizontal: 14,
    gap: 35,
  },
  place: {
    paddingHorizontal: 14,
  },
  sliderContainer: {
    marginTop: 35,
    paddingHorizontal: 16,
  },
  smallFiled: {
    paddingHorizontal: 16,
    marginTop: 5,
  },
  iconContainer: {
    paddingHorizontal: 16,
    marginTop: 35,
  },
  sortbyContainer: {
    paddingHorizontal: 16,
    marginTop: 35,
  },
  buttonContainer: {
    backgroundColor: color.backgroudcolor,
    paddingHorizontal: 16,
    marginBottom: 36,
  },
  smallFieldContainer: {
    flexDirection: 'row',
    gap: 15,
  },
  slider: {
    paddingHorizontal: 16,
  },
});

export default styles;
