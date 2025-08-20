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
    marginTop: 25,
    alignItems: 'center',
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
  },
  locationContainer: {
    flexDirection: 'row',
    marginTop: 10,
  },
  location: {
    fontSize: 18,
    color: color.darkGreen,
    marginLeft: 7,
    fontWeight: '600',
  },
  facilitieContainer: {
    marginTop: 25,
  },
  description: {
    fontSize: 17,
    fontWeight: '700',
  },
  text: {
    fontSize: 16,
    justifyContent: 'center',
    marginTop: 20,
    lineHeight: 22,
    color: color.lightGrey,
  },
  descriptionContainer: {
    marginTop: 25,
  },
  buttonContainer: {
    paddingHorizontal: 16,
    paddingBottom: 36,
    paddingTop: 10,
    backgroundColor: color.backgroudcolor,
  },
  galleryText: {
    marginTop: 25,
    fontSize: 17,
    fontWeight: '700',
  },
  flatlist: {
    gap: 10,
    marginTop: 25,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
});

export default styles;
