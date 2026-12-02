import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Login from '../pages/login';
import BottomRoutes from './bottom.routes';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function StackRoutes() {
  return (
    <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Principal" component={BottomRoutes} />
    </Stack.Navigator>
  );
}
