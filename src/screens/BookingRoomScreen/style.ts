import { StyleSheet } from 'react-native';
import { Platform } from 'react-native';

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: Platform.OS === 'ios' ? 220 : 240,
    borderRadius: 20,
    marginTop: 20,
  },
  container: {
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
  },
  location: {
    color: '#8b8b8b',
  },
  starLocationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingRight: 7,
    marginTop: 7,
  },
  titleContainer: {
    marginTop: 25,
  },
  categoryContainer: {
    marginVertical: 25,
  },
  countOfNights: {
    fontSize: 16,
    color: '#727272',
    fontWeight: '700',
    marginTop: 25,
  },
});

export default styles;
