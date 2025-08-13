import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './src/navigation/AppNavigator';
import { AuthProvider } from './src/contexts/AuthContext';
import { EventsProvider } from './src/contexts/EventsContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      <AuthProvider>
        <EventsProvider>
          <AppNavigator />
        </EventsProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
