/*
my_styles.ts
Xinxu Chen (chenxin@bu.edu)

This file defines the shared styles for the DadJokes app.
*/

import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8f9dad',
    paddingTop: 30,
    paddingHorizontal: 16,
  },

  centerContainer: {
    flex: 1,
    backgroundColor: '#8f9dad',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },

  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },

  titleText: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    color: '#1f2f6b',
  },

  jokeText: {
    fontSize: 18,
    lineHeight: 28,
    color: '#1f2f6b',
    marginBottom: 12,
  },

  smallText: {
    fontSize: 16,
    color: '#333333',
  },

  image: {
    width: '100%',
    height: 220,
    resizeMode: 'cover',
    borderRadius: 8,
    marginVertical: 12,
  },

  button: {
    backgroundColor: '#1677f0',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },

  buttonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },

  inputLabel: {
    fontSize: 18,
    color: '#1f2f6b',
    marginBottom: 8,
  },

  textInput: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
  },

  multilineInput: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
    height: 180,
    textAlignVertical: 'top',
  },

  listContainer: {
    backgroundColor: '#8f9dad',
    padding: 16,
  },

  listCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
  },
});