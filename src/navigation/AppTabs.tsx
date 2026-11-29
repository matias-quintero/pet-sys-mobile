import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { PawPrint, User } from 'lucide-react-native';

import ProfileScreen from '@/screens/ProfileScreen';
import PetsStack from './PetsStack';
import type { NavigatorScreenParams } from '@react-navigation/native';
import type { PetsStackParamList } from './types';

export type TabParamList = {
  Pets: NavigatorScreenParams<PetsStackParamList>;
  Profile: undefined;
};

const Tabs = createBottomTabNavigator<TabParamList>();

export default function AppTabs() {
  return (
    <Tabs.Navigator
      initialRouteName="Pets"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#1F3044',
        tabBarInactiveTintColor: '#526D82',
        tabBarStyle: { height: 72, paddingTop: 6, paddingBottom: 8 },
        tabBarLabelStyle: { fontSize: 12 },
      }}>
      <Tabs.Screen
        name="Pets"
        component={PetsStack}
        options={{
          title: 'Mis mascotas',
          tabBarIcon: ({ color, size }) => (
            <PawPrint color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Mi cuenta',
          tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
        }}
      />
    </Tabs.Navigator>
  );
}
