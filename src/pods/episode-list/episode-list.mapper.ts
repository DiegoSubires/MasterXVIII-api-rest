import type { EpisodeApi } from "./api/episode-list.api-model";
import type { EpisodeVm } from "./episode-list.vm";

export const mapEpisodeFromApiToVm = (episode: EpisodeApi): EpisodeVm => ({
  id: episode.id.toString(),
  name: episode.name ?? "Sin título",
  airDate: episode.air_date || "Desconocida",
  code: episode.episode || "N/A",
});

export const mapEpisodeListFromApiToVm = (
  episodes: EpisodeApi[],
): EpisodeVm[] =>
  Array.isArray(episodes) ? episodes.map(mapEpisodeFromApiToVm) : [];
