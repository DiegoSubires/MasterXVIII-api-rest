export interface InfoApi {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

export interface EpisodeApi {
  id: number | string;
  name: string;
  air_date: string;
  episode: string; // Ejemplo: "S01E01"
  characters?: string[];
  url?: string;
  created?: string;
}

export interface EpisodeResponseApi {
  info: InfoApi;
  results: EpisodeApi[];
}

export interface GetEpisodesGraphQLResponse {
  episodes: EpisodeResponseApi;
}

export interface GetEpisodesGraphQLVariables {
  page: number;
  name: string;
}
