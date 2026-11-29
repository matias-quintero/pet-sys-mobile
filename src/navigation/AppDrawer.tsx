import { createDrawerNavigator } from '@react-navigation/drawer';
import { Image } from 'react-native';

import { DrawerContent } from '@/components/layout/DrawerContent';
import PetsStack from './PetsStack';
import type { DrawerParamList } from './types';

const Drawer = createDrawerNavigator<DrawerParamList>();

export default function AppDrawer() {
  return (
    <Drawer.Navigator
      initialRouteName="Pets"
      drawerContent={(props) => <DrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: { backgroundColor: '#27374D', width: 290 },
        drawerActiveBackgroundColor: '#526D82',
        drawerActiveTintColor: '#DDE6ED',
        drawerInactiveTintColor: 'rgba(221, 230, 237, 0.75)',
        drawerLabelStyle: { fontSize: 16 },
        drawerItemStyle: { borderRadius: 10 },
      }}
    >
      <Drawer.Screen
        name="Pets"
        component={PetsStack}
        options={{
          title: 'Mis mascotas',
          drawerIcon: ({ color, size }) => (
            <Image
              source={require('@/assets/images/tabIcons/pets.png')}
              style={{ width: size, height: size, tintColor: color }}
            />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}