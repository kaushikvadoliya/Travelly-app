import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  sectionContainer: {
    width: '92%',
    alignSelf: 'center',
    marginBottom: 45,
  },
  container: {
    backgroundColor: color.white,
    borderRadius: 20,
    width: '100%',
    marginVertical: 10,
  },
  secondContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 10,
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    marginTop: 18,
  },
  time: {
    marginTop: 16,
    color: color.grey,
  },
  text: {
    marginLeft: 10,
    marginVertical: 16,
    fontSize: 16,
  },
  header: {
    marginTop: 20,
    fontSize: 17,
    color: color.lightGrey,
    fontWeight: '500',
  },
});

export default styles;
