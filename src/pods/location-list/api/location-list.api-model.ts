export interface InfoApi {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

export interface LocationApi {
  id: number | string;
  name: string;
  type: string;
  dimension: string;
  residents?: string[];
  url?: string;
  created?: string;
}

export interface LocationResponseApi {
  info: InfoApi;
  results: LocationApi[];
}

export interface GetLocationsGraphQLResponse {
  locations: LocationResponseApi;
}

export interface GetLocationsGraphQLVariables {
  page: number;
  name: string;
}
