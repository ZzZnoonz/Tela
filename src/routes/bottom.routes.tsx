import { MaterialCommunityIcons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { themas } from '../global/themes';
import ControleEstoque from '../pages/estoque';
import Produto from '../pages/produto';
import SaidaProduto from '../pages/saida';
import { alturaBarraInferior, style } from './styles';
import { BottomTabParamList } from './types';

const Tab = createBottomTabNavigator<BottomTabParamList>();

export default function BottomRoutes() {
  const { bottom } = useSafeAreaInsets();
  const { fontScale } = useWindowDimensions();
  const margemInferior = Math.max(bottom, 8);

  return (
    <Tab.Navigator
      initialRouteName="ControleEstoque"
      safeAreaInsets={{ bottom: margemInferior }}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: themas.Colors.text,
        tabBarInactiveTintColor: themas.Colors.gray,
        tabBarHideOnKeyboard: true,
        tabBarStyle: [style.tabBar, alturaBarraInferior(margemInferior, fontScale)],
        tabBarLabelStyle: style.tabLabel,
      }}
    >
      <Tab.Screen
        name="NovoProduto"
        component={Produto}
        options={{
          title: 'Novo produto',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="package-variant-closed-plus"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tab.Screen
        name="ControleEstoque"
        component={ControleEstoque}
        options={{
          title: 'Estoque',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="warehouse"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tab.Screen
        name="SaidaProduto"
        component={SaidaProduto}
        options={{
          title: 'Saída',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="package-up"
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
