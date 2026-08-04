import type {
  LocationResponseApi,
  GetLocationsGraphQLResponse,
  GetLocationsGraphQLVariables,
} from "./location-list.api-model";
import { apiClient } from "@/core/api/axios-client";
import { graphqlClient } from "@/core/api/graphql.client";

// ==========================================
// 1. MÉTODO REST (AXIOS)
// ==========================================

export const getLocationListRest = async (
  page: number = 1,
  name: string = "",
): Promise<LocationResponseApi> => {
  const { data } = await apiClient.get<LocationResponseApi>("/location", {
    params: { page, name },
  });
  return data;
};

// ==========================================
// 2. MÉTODO GRAPHQL
// ==========================================

export const getLocationListGraphQL = async (
  page: number = 1,
  name: string = "",
): Promise<LocationResponseApi> => {
  const query = `
    query($page: Int, $name: String) {
      locations(page: $page, filter: { name: $name }) {
        info {
          count
          pages
          next
          prev
        }
        results {
          id
          name
          type
          dimension
        }
      }
    }
  `;

  const data = await graphqlClient<
    GetLocationsGraphQLResponse,
    GetLocationsGraphQLVariables
  >({
    query,
    variables: { page, name },
  });

  return data.locations;
};

export const getLocationList = getLocationListGraphQL;
