import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: color.white,
    borderRadius: 17,
    justifyContent: 'center',
    height: 60,
    paddingVertical: 10,
  },
  fieldName: {
    fontSize: 12,
    color: color.grey,
    marginVertical: 5,
    marginLeft: 15,
    fontWeight: '500',
  },
  inputText: {
    fontSize: 18,
    marginHorizontal: 15,
    fontWeight: '500',
  },
});

export default styles;
