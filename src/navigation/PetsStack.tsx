import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MenuButton } from '@/components/layout/MenuButton';
import MyPetsScreen from '@/screens/pets/MyPetsScreen';
import PetDetailScreen from '@/screens/pets/PetDetailScreen';
import ConsultationDetailScreen from '@/screens/consultations/ConsultationDetailScreen';
import type { PetsStackParamList } from './types';

const Stack = createNativeStackNavigator<PetsStackParamList>();

export default function PetsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerTintColor: '#27374D', headerBackTitle: 'Volver', headerShadowVisible: false }}>
      <Stack.Screen name="MyPets" component={MyPetsScreen} options={{ title: 'Mis mascotas', headerLeft: () => <MenuButton /> }} />
      <Stack.Screen
        name="PetDetail"
        component={PetDetailScreen}
        options={({ route }) => ({ title: route.params.petName ?? 'Mascota' })}
      />
      <Stack.Screen name="ConsultationDetail" component={ConsultationDetailScreen} options={{ title: 'Consulta' }} />
    </Stack.Navigator>
  );
}