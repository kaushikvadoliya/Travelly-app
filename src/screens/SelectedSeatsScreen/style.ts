import { StyleSheet, Platform } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  mainContainer: {
    paddingHorizontal: 16,
    marginTop: 25,
  },
  scrollviewContainer: {
    gap: Platform.OS === 'ios' ? 32 : 40,
    alignItems: 'center',
    marginTop: 12,
  },
  active: {
    backgroundColor: color.yellow,
    paddingVertical: 12,
    paddingHorizontal: 17,
    borderRadius: 10,
  },
  inActive: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  scrollText: {
    fontSize: Platform.OS === 'ios' ? 15 : 18,
    fontWeight: '600',
  },
  scrollHeader: {
    fontSize: 17,
    fontWeight: '500',
  },
  nameContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25,
    paddingBottom: 10,
  },
  miniContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  nameText: {
    fontSize: 15,
    fontWeight: '500',
  },
  seatContainer: {
    paddingHorizontal: 15,
    gap: 8,
    marginTop: 20,
    paddingBottom: Platform.OS === 'ios' ? 180 : 220,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  twoSeat: {
    gap: 10,
    flexDirection: 'row',
  },
  rowText: {
    fontSize: 20,
    fontWeight: '500',
  },
  seriesText: {
    fontSize: 25,
    fontWeight: '700',
    height: 30,
    width: Platform.OS === 'ios' ? 50 : 60,
    textAlign: 'center',
  },
  selected: {
    backgroundColor: color.primary,
    paddingHorizontal: 10,
    borderRadius: 7,
    paddingVertical: 4,
  },
  booked: {
    backgroundColor: color.secondary,
    paddingHorizontal: 10,
    borderRadius: 7,
    paddingVertical: 4,
  },
  available: {
    backgroundColor: color.lightGreen,
    paddingHorizontal: 10,
    borderRadius: 7,
    paddingVertical: 4,
  },
});

export default styles;
