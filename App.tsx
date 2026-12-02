import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { InventoryProvider } from './src/context';
import Routes from './src/routes';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <InventoryProvider>
        <Routes />
      </InventoryProvider>
    </SafeAreaProvider>
  );
}
