import React from 'react';
import { ScrollView, Text, StyleSheet, View } from 'react-native';

export default function Exercise4() {
  const fruits = [
    'Apple',
    'Banana',
    'Cherry',
    'Date',
    'Elderberry',
    'Fig',
    'Grape',
  ];

  return (
    <ScrollView style={styles.scrollContainer}>
      {fruits.map((item, index) => (
        <View
          key={index}
          style={[
            styles.item,
            { backgroundColor: index % 2 === 0 ? '#e0f7fa' : '#ffe0b2' },
          ]}
        >
          <Text style={styles.itemText}>{item}</Text>
        </View>
      ))}

      {fruits.length > 5 && (
        <Text style={styles.endText}>End of List</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    margin: 20,
  },
  item: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  itemText: {
    fontSize: 18,
  },
  endText: {
    textAlign: 'center',
    fontSize: 16,
    marginTop: 12,
    color: 'gray',
  },
});
