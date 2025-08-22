import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  image: {
    width: 50,
    height: 50,
  },
  inActive: {
    backgroundColor: color.white,
    alignItems: 'center',
    padding: 10,
    borderRadius: 20,
  },
  images: {
    flexDirection: 'row',
    gap: 20,
    justifyContent: 'center',
    marginTop: 25,
  },
  active: {
    backgroundColor: color.yellow,
    alignItems: 'center',
    padding: 10,
    borderRadius: 20,
  },
  container: {
    paddingHorizontal: 16,
    gap: 20,
    marginTop: 35,
  },
  textcontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  nameText: {
    fontSize: 17,
    fontWeight: '600',
    color: color.darkGreen,
  },
  valueText: {
    fontSize: 15,
    fontWeight: '800',
  },
  secondContainer: {
    paddingHorizontal: 16,
    marginTop: 20,
  },
  upeerContainer: {
    borderRadius: 20,
    backgroundColor: color.white,
    padding: 20,
    gap: 20,
  },
  lowerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderRadius: 20,
    backgroundColor: color.white,
    padding: 20,
  },
  buttonContainer: {
    paddingHorizontal: 16,
    marginBottom: 36,
    backgroundColor: color.backgroudcolor,
  },
  smallFieldContainer: {
    flexDirection: 'row',
    gap: 15,
  },
});

export default styles;
