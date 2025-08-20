import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  mainContainer: {
    paddingHorizontal: 16,
  },
  image: {
    width: '100%',
    height: 270,
    borderRadius: 20,
    marginTop: 20,
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25,
    alignItems: 'center',
  },
  iconContainer: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  categoryContainer: {
    borderRadius: 10,
    backgroundColor: color.secondary,
    padding: 6,
  },
  heartContainer: {
    backgroundColor: color.white,
    padding: 6,
    borderRadius: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  locationdateContainer: {
    marginTop: 25,
    gap: 15,
  },
  locationContainer: {
    flexDirection: 'row',
  },
  datetimeContainer: {
    flexDirection: 'row',
    gap: 30,
  },
  location: {
    fontSize: 18,
    color: color.darkGreen,
    marginLeft: 7,
    fontWeight: '600',
  },
  detailsContainer: {
    marginTop: 25,
  },
  descriptionHeading: {
    fontSize: 17,
    fontWeight: '700',
  },
  description: {
    fontSize: 16,
    justifyContent: 'center',
    marginTop: 20,
    lineHeight: 22,
    color: color.lightGrey,
  },
  LocationText: {
    marginTop: 30,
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
    marginBottom: 20,
  },
});

export default styles;
