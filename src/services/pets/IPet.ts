export interface IPetResponse {
    id: number;
    name: string;
    speciesId: number;
    speciesName: string;
    breedId: number;
    breedName: string;
    birthDate: string;
    clientId: number;
    clientName: string;
    isSuspended: boolean;
    imageUrl: string | null;
}
