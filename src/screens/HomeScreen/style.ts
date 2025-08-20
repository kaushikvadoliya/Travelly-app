import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';
import { spacing } from '../../utils/spacing';

const styles = StyleSheet.create({
  headerContainer: {
    marginTop: 10,
    width: '92%',
    alignItems: 'flex-start',
    gap: 5,
  },
  container: {
    alignItems: 'center',
  },
  header: {
    fontSize: 17,
    fontWeight: '400',
  },
  searchContainer: {
    marginTop: 15,
  },
  bookingText: {
    fontSize: 18,
    fontWeight: '500',
  },
  iconContainer: {
    alignSelf: 'center',
    marginTop: 15,
  },
  bookingTextContainer: {
    alignSelf: 'flex-start',
    marginLeft: 20,
  },
  suggestionPanel: {
    width: '100%',
    marginVertical: 20,
    paddingHorizontal: spacing.screenPadding,
    backgroundColor: color.backgroudcolor,
  },
  flatlistText: {
    fontSize: 18,
    fontWeight: '500',
    color: color.black,
    marginVertical: 15,
  },
  flatlistContainer: {
    flex: 1,
    paddingHorizontal: 16,
    backgroundColor: color.backgroudcolor,
  },
  homeName: {
    fontWeight: '700',
    fontSize: 23,
  },
  Nodata: {
    alignSelf: 'center',
    fontSize: 20,
    paddingTop: 50,
  },
  mainContainer: { paddingBottom: 10 },
  flatlist: {
    gap: 20,
  },
});

export default styles;
