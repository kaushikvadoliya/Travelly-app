import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  image: {
    height: 220,
  },
  container: {
    paddingHorizontal: 20,
    width: '100%',
    backgroundColor: 'white',
    marginTop: 20,
    borderRadius: 20,
    alignItems: 'center',
  },
  mainContainer: {
    paddingHorizontal: 16,
  },
  text: {
    alignSelf: 'center',
    fontSize: 17,
    fontWeight: '500',
    letterSpacing: 1,
    marginVertical: 25,
  },
  dashed: {
    borderWidth: 1,
    borderStyle: 'dashed',
    marginHorizontal: 16,
  },
  barcodeContainer: {
    // height: '40%',
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    flex: 1,
  },
  heading: {
    fontSize: 13,
    color: color.darkGreen,
    fontWeight: '600',
  },
  detailsContainer: {
    paddingVertical: 25,
    gap: 25,
  },
  date: {
    fontSize: 17,
    fontWeight: '500',
    marginTop: 2,
    marginBottom: 30,
  },
  buttonContainer: {
    alignItems: 'center',
    marginBottom: 36,
    backgroundColor: color.backgroudcolor,
  },
});

export default styles;
