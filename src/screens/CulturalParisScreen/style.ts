import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  mainContainer: {
    paddingHorizontal: 16,
  },
  image: {
    width: '100%',
    height: 280,
    borderRadius: 20,
    marginTop: 20,
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    alignItems: 'center',
  },
  iconContainer: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  heartContainer: {
    backgroundColor: 'white',
    padding: 6,
    borderRadius: 10,
  },
  rating: {
    fontSize: 16,
    fontWeight: '800',
    color: color.primary,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
  },
  locationdateContainer: {
    marginTop: 25,
    gap: 15,
  },
  locationContainer: {
    flexDirection: 'row',
  },
  location: {
    fontSize: 18,
    color: color.darkGreen,
    marginLeft: 7,
    fontWeight: '600',
  },
  detailsContainer: {
    marginTop: 25,
    height: 160,
  },
  what: {
    fontSize: 17,
    fontWeight: '700',
  },
  included: {
    marginTop: 10,
    fontSize: 16,
  },
  description: {
    fontSize: 16,
    justifyContent: 'center',
    marginTop: 20,
    lineHeight: 22,
    color: '#414141',
  },
  LocationText: {
    marginTop: 25,
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 15,
  },
  bookingContainer: {
    padding: 16,
    marginBottom: 20,
    backgroundColor: color.backgroudcolor,
  },
  mapImage: {
    height: 500,
    width: '100%',
    borderRadius: 20,
    marginBottom: 20,
  },
});

export default styles;
