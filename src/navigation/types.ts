export type PetsStackParamList = {
  MyPets: undefined;
  PetDetail: { petId: number; petName?: string };
  ConsultationDetail: { consultationId: number; petId: number };
};
