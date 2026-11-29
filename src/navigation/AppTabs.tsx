import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image } from 'react-native';
import HomeScreen from '@/screens/HomeScreen';
import PetsStack from './PetsStack';
import type { TabParamList } from './types';

const BottomTabs = createBottomTabNavigator<TabParamList>();

export default function AppTabs() {
  return (
    <BottomTabs.Navigator screenOptions={{ headerShown: false }}>
      <BottomTabs.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Inicio',
          tabBarIcon: ({ color, size }) => (
            <Image
              source={require('@/assets/images/tabIcons/home.png')}
              style={{ width: size, height: size, tintColor: color }}
            />
          ),
        }}
      />
      <BottomTabs.Screen
        name="Pets"
        component={PetsStack}
        options={{
          title: 'Mascotas',
          tabBarIcon: ({ color, size }) => (
            <Image
              source={require('@/assets/images/tabIcons/pets.png')}
              style={{ width: size, height: size, tintColor: color }}
            />
          ),
        }}
      />
    </BottomTabs.Navigator>
  );
}