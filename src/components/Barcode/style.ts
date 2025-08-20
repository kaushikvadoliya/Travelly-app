import { StyleSheet } from 'react-native';
import { color } from '../../utils/color';

const styles = StyleSheet.create({
  barcode: {
    width: '100%',
    height: 45,
  },
  barcodeText: {
    alignSelf: 'center',
    marginTop: 10,
    color: color.black,
  },
});

export default styles;
