import { StyleSheet } from 'react-native';
import { Platform } from 'react-native';

const styles = StyleSheet.create({
  image: {
    height: 28,
    width: 28,
    marginRight: 10,
  },
  container: {
    flexDirection: 'row',
    gap: 7,
    width: '100%',
  },
  normalText: {
    fontSize:Platform.OS === 'ios' ? 19 : 22,
    fontWeight: '600',
  },
  highlightText: {
    fontSize:Platform.OS === 'ios' ? 19 : 22,
    color: '#00bfff',
    fontWeight: '600',
  },
  secondContainer: {
    alignSelf: 'flex-start',
    marginLeft: 45,
  },
});

export default styles;
