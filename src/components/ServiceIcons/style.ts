import { StyleSheet, Platform } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '92%',
  },
  icon: {
    backgroundColor: '#00635d',
    padding: Platform.OS === 'ios' ? 20 : 25,
    borderRadius: 20,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 15,
    fontWeight: '500',
    marginTop: 5,
  },
});

export default styles;
