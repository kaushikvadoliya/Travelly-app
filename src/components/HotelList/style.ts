import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    width: '50%',
  },
  starContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingVertical: 5,
    alignSelf: 'flex-end',
    marginTop: 12,
    marginRight: 12,
    gap: 5,
    borderRadius: 5,
    paddingHorizontal: 5,
  },
  image: {
    height: 'auto',
    width: '100%',
  },
  detailsContainer: {
    marginTop: 125,
    marginLeft: 12,
  },

  title: {
    fontWeight: '600',
    color: 'white',
    fontSize: 18,
  },
  location: {
    color: 'white',
  },
  price: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default styles;
