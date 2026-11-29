import type { NavigatorScreenParams } from '@react-navigation/native';

export type PetsStackParamList = {
  MyPets: undefined;
  PetDetail: { petId: number; petName?: string };
  ConsultationDetail: { consultationId: number; petId: number };
};

export type TabParamList = {
  Home: undefined;
  Pets: NavigatorScreenParams<PetsStackParamList>;
};