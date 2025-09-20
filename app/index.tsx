import React from 'react';
import { SafeAreaView, ScrollView } from 'react-native';

// Import all exercises
import Exercise1 from './Exercice1';
import Exercise2 from './Exercice2';
import Exercise3 from './Exercice3';
import Exercise4 from './Exercice4';

export default function Index() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* Use ScrollView so everything fits if screen is small */}
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 20 }}>
        <Exercise1 />
        <Exercise2 />
        <Exercise3 />
        <Exercise4 />
      </ScrollView>
    </SafeAreaView>
  );
}
