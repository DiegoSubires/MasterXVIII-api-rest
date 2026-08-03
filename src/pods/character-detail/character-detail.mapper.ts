import * as apiModel from "./api/character-detail.api-model";
import * as viewModel from "./character-detail.vm";

export const mapCharacterFromApiToVm = (
  character: apiModel.CharacterDetailApi,
): viewModel.CharacterDetailVm => ({
  id: character.id.toString(),
  name: character.name,
  status: character.status,
  species: character.species,
  type: character.type || "N/A",
  gender: character.gender,
  origin: character.origin?.name || "Desconocido",
  location: character.location?.name || "Desconocido",
  image: character.image,
  episodesCount: character.episode ? character.episode.length : 0,
  bestSentence: character.bestSentence || "",
});

export const mapCharacterFromVmToApi = (
  characterVm: viewModel.CharacterDetailVm,
  originalApiCharacter: apiModel.CharacterDetailApi,
): apiModel.CharacterDetailApi => ({
  ...originalApiCharacter,
  bestSentence: characterVm.bestSentence,
});
