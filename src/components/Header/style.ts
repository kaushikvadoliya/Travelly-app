import { StyleSheet } from 'react-native';
import { Dimensions } from 'react-native';
import { Platform } from 'react-native';

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    width: width * 1,
  },
  text: {
    fontSize: Platform.OS === 'ios' ? 22 : 25,
    fontWeight: Platform.OS === 'ios' ? '700' : '800',
    alignSelf: 'center',
  },
  paginationContainer: {
    gap: 4,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  textBackContainer: {
    alignItems: 'center',
    width: width * 1,
    marginTop: Platform.OS === 'ios' ? 10 : 5,
  },
  textContainer: {
    alignItems: 'center',
    width: width * 0.9,
    marginTop: Platform.OS === 'ios' ? 10 : 5,
  },
  icon: {
    position: 'absolute',
    right: '1%',
    top: Platform.OS === 'ios' ? '10%' : '15%',
  },
});

export default styles;
