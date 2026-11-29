import { hasDateTime, todayDate } from './datetime';

export function formatPetAge(birthDate: string): string {
  const today = todayDate();
  if (!hasDateTime(birthDate) || birthDate > today) return 'Sin registrar';

  const currentYear = today.slice(0, 4);
  const birthdayThisYear = `${currentYear}${birthDate.slice(4)}`;
  const years = Number(currentYear) - Number(birthDate.slice(0, 4));
  const age = today < birthdayThisYear ? years - 1 : years;

  if (age === 0) return 'Menos de 1 año';
  return age === 1 ? '1 año' : `${age} años`;
}