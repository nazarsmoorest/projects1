import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function NoResultScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.message}>Submit your request to another person</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  message: {
    fontSize: 22,
    fontWeight: '600',
    color: '#c0b0b0',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
});
