import { StyleSheet } from 'react-native';
import { COLORS } from './theme';

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: COLORS.black,
  },

  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#444',
    color: COLORS.white,
    marginBottom: 20,
    padding: 10,
  },

  button: {
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
});