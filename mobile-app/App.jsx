
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { AuthProvider } from './src/contexts/AuthContext';
import { DeliveryProvider } from './src/contexts/DeliveryContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <DeliveryProvider>
          <AppNavigator />
          <StatusBar style="auto" />
        </DeliveryProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
