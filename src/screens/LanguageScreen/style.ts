import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  firstContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  image: {
    height: 25,
    width: 35,
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  mainContainer: {
    gap: 20,
    paddingHorizontal: 16,
    marginTop: 25,
    backgroundColor: color.backgroudcolor,
  },
  text: {
    fontSize: 16,
    fontWeight: '500',
  },
  button: {
    borderColor: color.secondary,
    borderWidth: 1,
    borderRadius: 50,
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonContainer: {
    marginBottom: 15,
    paddingHorizontal: 16,
    backgroundColor: color.backgroudcolor,
  },
});

export default styles;
