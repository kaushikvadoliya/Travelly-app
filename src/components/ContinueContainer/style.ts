import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  mainContainer: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: color.white,
    paddingBottom: 30,
  },
  firstContainer: {
    marginVertical: 30,
    gap: 22,
    paddingHorizontal: 16,
  },
  container: {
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
    color: color.black,
  },
  buttonContainer: {
    paddingHorizontal: 16,
    borderBottomWidth: 3,
    borderBottomColor: color.backgroudcolor,
    paddingBottom: 15,
  },
});

export default styles;
