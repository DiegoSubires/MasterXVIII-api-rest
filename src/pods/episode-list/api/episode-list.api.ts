import type {
  EpisodeResponseApi,
  GetEpisodesGraphQLResponse,
  GetEpisodesGraphQLVariables,
} from "./episode-list.api-model";
import { apiClient } from "@/core/api/axios-client";
import { graphqlClient } from "@/core/api/graphql.client";

// ==========================================
// 1. MÉTODO REST (AXIOS)
// ==========================================
export const getEpisodeListRest = async (
  page: number = 1,
  name: string = "",
): Promise<EpisodeResponseApi> => {
  const { data } = await apiClient.get<EpisodeResponseApi>("/episode", {
    params: { page, name },
  });
  return data;
};

// ==========================================
// 2. MÉTODO GRAPHQL
// ==========================================
export const getEpisodeListGraphQL = async (
  page: number = 1,
  name: string = "",
): Promise<EpisodeResponseApi> => {
  const query = `
    query($page: Int, $name: String) {
      episodes(page: $page, filter: { name: $name }) {
        info {
          count
          pages
          next
          prev
        }
        results {
          id
          name
          air_date
          episode
        }
      }
    }
  `;

  const data = await graphqlClient<
    GetEpisodesGraphQLResponse,
    GetEpisodesGraphQLVariables
  >({
    query,
    variables: { page, name },
  });

  return data.episodes;
};

export const getEpisodeList = getEpisodeListGraphQL;
