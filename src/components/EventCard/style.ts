import { StyleSheet } from 'react-native';
import { Platform } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    width: '50%',
  },
  image: {
    height: Platform.OS === 'ios' ? 230 : 250,
    width: '100%',
  },
  detailsContainer: {
    marginTop: 140,
    marginLeft: 12,
  },

  title: {
    fontWeight: '600',
    color: color.white,
    fontSize: 15,
  },
  location: {
    color: color.white,
    fontSize: 12,
  },
  date: {
    color: color.white,
    fontSize: 15,
    fontWeight: '600',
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
  categoryContainer: {
    backgroundColor: color.secondary,
    padding: 4,
    borderRadius: 8,
    justifyContent: 'center',
  },
});

export default styles;
