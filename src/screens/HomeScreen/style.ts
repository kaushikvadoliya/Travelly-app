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
    color: '#232323',
    marginBottom: 15,
  },
  flatlistContainer: {
    width: '94%',
    backgroundColor: '#f5f5f5',
    marginTop: 15,
  },
  homeName: {
    fontWeight: '700',
    fontSize: 23,
  },
});

export default styles;
