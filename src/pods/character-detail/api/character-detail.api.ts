import axios from "axios";
import type { CharacterDetailApi } from "./character-detail.api-model";

const MOCK_URL = "http://localhost:3000/characters";

export const getCharacter = async (id: string): Promise<CharacterDetailApi> => {
  const { data } = await axios.get<CharacterDetailApi>(`${MOCK_URL}/${id}`);
  return data;
};

export const saveCharacter = async (
  character: CharacterDetailApi,
): Promise<boolean> => {
  await axios.put(`${MOCK_URL}/${character.id}`, character);
  return true;
};
