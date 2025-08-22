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
  title: {
    fontSize: 18,
    fontWeight: '500',
    marginTop: 20,
    color: color.black,
  },
  firstContainer: {
    alignItems: 'center',
    paddingVertical: 25,
    backgroundColor: color.white,
    borderRadius: 20,
    marginTop: 25,
  },
  secondContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: color.white,
    paddingHorizontal: 25,
    borderRadius: 20,
    paddingVertical: 25,
  },
  thirdContainer: {
    paddingVertical: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: color.white,
    paddingHorizontal: 25,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  barcodeContainer: {
    paddingHorizontal: 25,
    backgroundColor: color.white,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    paddingBottom: 25,
  },
  buttonContainer: {
    marginBottom: 36,
    paddingHorizontal: 16,
    backgroundColor: color.backgroudcolor,
  },
});

export default styles;
