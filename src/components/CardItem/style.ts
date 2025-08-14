import { StyleSheet } from 'react-native';
import { Platform } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  image: {
    height: Platform.OS === 'ios' ? 230 : 280,
    width: Platform.OS === 'ios' ? 174 : 198,
  },
  title: {
    fontWeight: '600',
    color: color.white,
    fontSize: 18,
  },
  price: {
    color: color.white,
    fontSize: 14,
    fontWeight: '600',
  },
  container: {
    marginTop: Platform.OS === 'ios' ? 125 : 140,
    marginLeft: 10,
  },
  rating: {
    color: color.primary,
  },
  ratingContainer: {
    flexDirection: 'row',
    backgroundColor: color.white,
    alignSelf: 'flex-end',
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  heartContainer: {
    backgroundColor: color.white,
    padding: 4,
    borderRadius: 8,
  },
  iconContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
    marginRight: 8,
    gap: 7,
  },
  verticleScrollImage: {
    height: Platform.OS === 'ios' ? 230 : 250,
    width: '100%',
  },
  mainContainer: {
    paddingHorizontal: 10,
    width: '50%',
  },
});

export default styles;
