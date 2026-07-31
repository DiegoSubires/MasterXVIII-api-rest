import type {
  CharacterApi,
  CharacterResponseApi,
} from "./character-list.api-model";
import { apiClient } from "@/core/api/axios-client";

// Obtener la lista de personajes
export const getCharacterList = async (): Promise<CharacterApi[]> => {
  const { data } = await apiClient.get<CharacterResponseApi>("/character");
  return data.results; // Devuelve directamente el array 'results'
};

// Obtener un personaje por su ID (para el pod de detalle)
export const getCharacterDetail = async (id: string): Promise<CharacterApi> => {
  const { data } = await apiClient.get<CharacterApi>(`/character/${id}`);
  return data;
};
