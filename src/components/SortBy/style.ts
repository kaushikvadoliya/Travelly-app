import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  button: {
    borderColor: color.secondary,
    borderWidth: 1,
    borderRadius: 50,
    width: 26,
    padding: 3,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  scroll: {
    rowGap: 10,
  },
  sortText: { fontSize: 15, fontWeight: '700', marginBottom: 17 },
  text: {
    fontSize: 15,
    fontWeight: '500',
  },
});

export default styles;
