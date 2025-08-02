import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  activeColor: {
    backgroundColor: '#069083',
  },
  button: {
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
  },
  container: {
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
    height: 40,
  },
  activeText: {
    color: 'white',
    paddingHorizontal: 7,
    paddingVertical: 3,
    margin: 5,
  },
  text: {
    fontSize: 15,
    fontWeight: '500',
  },
});

export default styles;
