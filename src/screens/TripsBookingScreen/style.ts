import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  image: {
    height: 220,
  },
  container: {
    paddingHorizontal: 20,
    width: '100%',
    backgroundColor: color.white,
    marginTop: 20,
    borderRadius: 20,
    alignItems: 'center',
  },
  mainContainer: {
    paddingHorizontal: 16,
  },
  text: {
    alignSelf: 'center',
    fontSize: 18,
    fontWeight: '500',
    letterSpacing: 1,
    marginVertical: 25,
    color: color.black,
  },
  barcodeContainer: {
    width: '100%',
    backgroundColor: color.white,
    borderRadius: 20,
    padding: 20,
    flex: 1,
  },
  detailsContainer: {
    paddingVertical: 25,
    gap: 25,
  },
  buttonContainer: {
    paddingHorizontal: 16,
    marginBottom: 36,
    backgroundColor: color.backgroudcolor,
  },
});

export default styles;
