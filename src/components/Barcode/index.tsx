import { Image } from 'react-native';
import styles from './style';
import { Text, View } from 'react-native';
import { Images } from '../../utils/Images';

const Barcode = () => {
  return (
    <View>
      <Image style={styles.barcode} source={Images.barcode} />
      <Text style={styles.barcodeText}>A3247372547628</Text>
    </View>
  );
};

export default Barcode;
