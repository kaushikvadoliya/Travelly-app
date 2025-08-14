import { StyleSheet } from 'react-native';
import { Platform } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    width: '50%',
  },
  starContainer: {
    flexDirection: 'row',
    backgroundColor: color.white,
    paddingVertical: 5,
    alignSelf: 'flex-end',
    marginTop: 12,
    marginRight: 12,
    borderRadius: 5,
    paddingHorizontal: 5,
  },
  image: {
    height: Platform.OS === 'ios' ? 230 : 250,
    width: '100%',
  },
  detailsContainer: {
    marginTop: 125,
    marginLeft: 12,
  },

  title: {
    fontWeight: '600',
    color: color.white,
    fontSize: 18,
  },
  location: {
    color: color.white,
  },
  price: {
    color: color.white,
    fontSize: 14,
    fontWeight: '600',
  },
});

export default styles;
