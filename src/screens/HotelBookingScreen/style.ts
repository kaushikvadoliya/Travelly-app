import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  mainContainer: {
    paddingHorizontal: 16,
  },
  image: {
    height: 200,
    width: 200,
  },
  firstContainer: {
    alignItems: 'center',
    paddingVertical: 20,
    gap: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    marginTop: 25,
  },
  secondContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'white',
    paddingHorizontal: 25,
    borderRadius: 20,
    paddingVertical: 25,
  },
  thirdContainer: {
    paddingVertical: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'white',
    paddingHorizontal: 25,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  barcodeContainer: {
    paddingHorizontal: 25,
    backgroundColor: 'white',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    paddingBottom: 25,
  },
  buttonContainer: {
    marginBottom: 36,
    alignItems: 'center',
    backgroundColor: color.backgroudcolor,
  },
});

export default styles;
