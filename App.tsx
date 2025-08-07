import AppNavigator from './src/navigation/AppNavigator';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ToastProvider } from 'react-native-toast-notifications';

const App = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ToastProvider>
        <SafeAreaProvider>
          <AppNavigator />
        </SafeAreaProvider>
      </ToastProvider>
    </GestureHandlerRootView>
  );
};

export default App;
