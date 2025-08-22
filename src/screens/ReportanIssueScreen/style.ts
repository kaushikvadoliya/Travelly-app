import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginTop: 25,
  },
  inputText: {
    backgroundColor: color.white,
    fontSize: 18,
    paddingHorizontal: 15,
    paddingVertical: 20,
    borderRadius: 20,
    height: 200,
  },
  buttonContainer: {
    paddingHorizontal: 16,
    marginBottom: 15,
    backgroundColor: color.backgroudcolor,
  },
});

export default styles;
