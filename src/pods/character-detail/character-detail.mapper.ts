import type { CharacterApi } from "@/pods/character-list/api/character-list.api-model";
import type { CharacterDetailVm } from "./character-detail.vm";

export const mapCharacterDetailFromApiToVm = (
  character: CharacterApi,
): CharacterDetailVm => ({
  id: character.id.toString(),
  name: character.name,
  status: character.status,
  species: character.species,
  type: character.type || "N/A",
  gender: character.gender,
  origin: character.origin?.name ?? "Desconocido",
  location: character.location?.name ?? "Desconocida",
  image: character.image,
  episodesCount: character.episode ? character.episode.length : 0,
});
