import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function Exercise2() {
  return (
    <View style={styles.profileCard}>
      <Image
        source={{ uri: 'lab1\app\muscuCat.jpeg' }}
        style={styles.profileImage}
      />
      <Text style={styles.nameText}></Text>Habib DIOP
      <Text style={styles.bioText}>Software Developer</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    backgroundColor: '#f0f0f0',
    padding: 20,
    margin: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 12,
  },
  nameText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  bioText: {
    fontSize: 14,
    color: '#666',
  },
});
